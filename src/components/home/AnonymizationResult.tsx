"use client";

import React from 'react';
import Image from 'next/image';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowRight } from 'lucide-react';
import { ProcessedFile } from '@/entities/ProcessedFile';

interface AnonymizationResultProps {
  file: ProcessedFile;
}

export default function AnonymizationResult({ file }: AnonymizationResultProps) {
  if (!file) return null;

  const { fileType, processedFileUrl, anonymizationDetails } = file;

  if (fileType === 'image') {
    return (
      <div>
        <p className="text-sm text-slate-600 mb-4">Sensitive visual information has been redacted with black bars.</p>
        <Image src={processedFileUrl!} alt="Processed" width={800} height={600} className="max-w-full max-h-[70vh] rounded-lg mx-auto border" />
      </div>
    );
  }

  if (fileType === 'pdf' || fileType === 'csv') {
    return (
      <div className="max-h-[75vh] flex flex-col">
        <p className="text-sm text-slate-600 mb-4">
          {fileType === 'pdf'
            ? "The original PDF is shown for context. Below is a list of sensitive data found and the suggested replacements."
            : "Below is a list of sensitive data found in the CSV and the dummy data used for replacement."
          }
        </p>
        <div className="flex-1 overflow-y-auto border rounded-lg">
          <Table>
            <TableHeader className="sticky top-0 bg-slate-50">
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Original Data</TableHead>
                <TableHead></TableHead>
                <TableHead>Anonymized Data</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(anonymizationDetails || []).length > 0 ? (
                anonymizationDetails!.map((item, index: number) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{item.type}</TableCell>
                    <TableCell><span className="font-mono bg-red-100 text-red-800 p-1 rounded text-xs">{item.original}</span></TableCell>
                    <TableCell className="text-center"><ArrowRight className="h-4 w-4 text-slate-400 mx-auto" /></TableCell>
                    <TableCell><span className="font-mono bg-green-100 text-green-800 p-1 rounded text-xs">{item.replacement}</span></TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center h-24">
                    No sensitive data was detected in the document&apos;s text content.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    );
  }

  return <p>No preview available for this file type.</p>;
}