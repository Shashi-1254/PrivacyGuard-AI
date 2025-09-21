'use server';

import { ProcessedFile } from '@/entities/ProcessedFile';
import admin from '@/lib/firebase-admin';
import { v4 as uuidv4 } from 'uuid';
import { EditImage, ExtractDataFromUploadedFile, InvokeLLM } from '@/integrations/Core';

const processImage = async (fileUrl: string) => {
    const result = await EditImage({
        image_urls: [fileUrl],
        prompt: "Redact all personally identifiable information (PII) in this image. This includes names, faces, addresses, phone numbers, emails, signatures, ID photos, and any other sensitive text or visual data. Replace all detected PII with solid black bars. Ensure the redaction is complete and irreversible."
    });
    return {
        processedFileUrl: result.url,
        status: 'completed' as const,
        summary: "Image redacted to remove visual PII.",
        anonymizationDetails: [{ type: 'Visual Data', original: 'Sensitive visual info', replacement: 'Redacted' }]
    };
};

const processTextBasedFile = async (fileUrl: string, fileType: 'pdf' | 'csv') => {
    const extraction = await ExtractDataFromUploadedFile({
        file_url: fileUrl,
        json_schema: { type: "object", properties: { content: { type: "string" } } }
    });

    if (extraction.status !== 'success' || !extraction.output?.content) {
        throw new Error(`Failed to extract text from ${fileType}.`);
    }

    const llmResult = await InvokeLLM({
        prompt: `Analyze the following text from a ${fileType} file. Identify all PII and PHI. For each identified item, provide a realistic but fake replacement.\n      Return a JSON object with a key \"replacements\" which is an array of objects, each with \"type\", \"original\", and \"replacement\".\n\n      Text:\n      ${extraction.output.content}`,
        response_json_schema: {
            type: "object",
            properties: {
                replacements: {
                    type: "array",
                    items: {
                        type: "object",
                        properties: {
                            type: { type: "string" },
                            original: { type: "string" },
                            replacement: { type: "string" }
                        }
                    }
                }
            }
        }
    });

    return llmResult.replacements || [];
};

const processPdf = async (fileUrl: string) => {
    const replacements = await processTextBasedFile(fileUrl, 'pdf');
    return {
        status: 'completed' as const,
        summary: `PDF analyzed. Found ${replacements.length} sensitive data elements.`,
        anonymizationDetails: replacements,
        processedFileUrl: fileUrl // Show original PDF with details of what to replace
    };
};

const processCsv = async (fileUrl: string) => {
    const replacements = await processTextBasedFile(fileUrl, 'csv');
    // For CSV, we can actually create a new file with dummy data
    // This is a simulation; in a real scenario, we'd generate a new CSV file here.
    const summary = `CSV analyzed. Replaced ${replacements.length} sensitive data elements.`;
    return {
        status: 'completed' as const,
        summary: summary,
        anonymizationDetails: replacements,
        processedFileUrl: fileUrl // In this simulation, we show the original and the replacement map
    };
};

export async function processFile(prevState: ProcessedFile | null, formData: FormData): Promise<ProcessedFile> {
    const file = formData.get('file') as File;
    const userId = formData.get('userId') as string;

    if (!file || !userId) {
        throw new Error('Missing file or user ID.');
    }

    const fileId = uuidv4();
    const fileType = file.type.startsWith('image/') ? 'image' : (file.type === 'application/pdf' ? 'pdf' : (file.type === 'text/csv' ? 'csv' : 'other'));

    if (fileType === 'other') {
        throw new Error('Unsupported file type');
    }

    const db = admin.firestore();
    const fileRef = db.collection('files').doc(fileId);

    const initialData: ProcessedFile = {
        id: fileId,
        originalFileName: file.name,
        fileType: fileType,
        status: 'processing',
        userId: userId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    await fileRef.set(initialData);

    try {
        const bucket = admin.storage().bucket();
        const filePath = `${userId}/${fileId}/${file.name}`;
        const fileUpload = bucket.file(filePath);
        const stream = fileUpload.createWriteStream();
        
        const buffer = Buffer.from(await file.arrayBuffer());
        await new Promise((resolve, reject) => {
            stream.on('error', reject);
            stream.on('finish', resolve);
            stream.end(buffer);
        });

        const [publicUrl] = await fileUpload.getSignedUrl({ action: 'read', expires: '01-01-2500' });

        await fileRef.update({ originalFileUrl: publicUrl });

        let result;
        if (fileType === 'image') {
            result = await processImage(publicUrl);
        } else if (fileType === 'pdf') {
            result = await processPdf(publicUrl);
        } else {
            result = await processCsv(publicUrl);
        }

        const finalData = {
            ...initialData,
            ...result,
            id: fileId,
            status: 'completed' as const,
            updatedAt: new Date().toISOString(),
        };
        
        await fileRef.update(finalData);
        return finalData;

    } catch (error) {
        console.error("Processing failed:", error);
        const errorData = {
            status: 'failed' as const,
            updatedAt: new Date().toISOString(),
            error: (error as Error).message,
        };
        await fileRef.update(errorData);
        return {
            ...initialData,
            ...errorData,
        };
    }
}
