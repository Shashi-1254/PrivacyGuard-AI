"use client";

import React, { useState, useRef } from 'react';
import { UploadCloud, Loader2, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isUploading: boolean;
}

export default function FileUpload({ onFileSelect, isUploading }: FileUploadProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File | null) => {
    if (file && !isUploading) {
      const acceptedTypes = ['image/png', 'image/jpeg', 'application/pdf', 'text/csv'];
      if (!acceptedTypes.includes(file.type)) {
        setError(`Unsupported file type: ${file.type}. Please upload a PNG, JPG, PDF, or CSV.`);
        return;
      }

      setError(null);
      onFileSelect(file);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isUploading) return;
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isUploading) return;
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
      // Reset the input value in case the same file is selected again
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
       // Reset the input value
       if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  return (
    <div className="relative mb-12">
        <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={cn(
                "relative flex flex-col items-center justify-center w-full p-12 border-2 border-dashed rounded-2xl transition-all duration-300 ease-in-out",
                "text-center cursor-pointer",
                "bg-background/50 backdrop-blur-sm",
                isDragActive
                    ? "border-primary shadow-2xl shadow-primary/30 scale-105"
                    : "border-border hover:border-primary/50",
                isUploading ? "cursor-not-allowed bg-secondary/70" : "",
                error ? "border-destructive shake" : ""
            )}
        >
            <input 
                ref={inputRef} 
                type="file" 
                name="file"
                className="hidden" 
                onChange={handleChange}
                accept="image/png, image/jpeg, application/pdf, text/csv"
                disabled={isUploading}
            />
            
            <div className={cn("transition-opacity duration-300", isUploading ? "opacity-0" : "opacity-100")}>
                <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/10 to-primary/20 shadow-inner">
                     <UploadCloud className="w-10 h-10 text-primary" />
                </div>
                <p className="text-xl font-semibold text-foreground">
                  {isDragActive ? 'Release to upload the file' : 'Drag & drop a file, or click to select'}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">Supported formats: PDF, PNG, JPG, CSV</p>
            </div>

            {isUploading && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-foreground z-10">
                    <Loader2 className="h-12 w-12 animate-spin mb-4 text-primary" />
                    <p className="text-lg font-semibold">Processing File...</p>
                    <p className="text-sm text-muted-foreground">Please wait while we anonymize your document.</p>
                </div>
            )}

            {error && !isUploading && (
                <div className="mt-4 flex items-center justify-center text-sm text-destructive">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    {error}
                </div>
            )}
        </div>
    </div>
  );
}
