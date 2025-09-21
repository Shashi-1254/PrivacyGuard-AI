export interface ProcessedFile {
    id: string;
    originalFileName: string;
    fileType: 'image' | 'pdf' | 'csv' | 'other';
    status: 'processing' | 'completed' | 'failed';
    processedFileUrl?: string;
    summary?: string;
    anonymizationDetails?: { type: string; original: string; replacement: string }[];
    createdAt: string;
    updatedAt: string;
    userId: string;
  }
  