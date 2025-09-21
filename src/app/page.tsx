'use client';

import React, { useState, useEffect, useActionState, useRef } from 'react';
import { ProcessedFile } from '@/entities/ProcessedFile';
import { useToast } from '@/components/ui/use-toast';
import { useAuth } from '@/hooks/useAuth';
import FileUpload from '../components/home/FileUpload';
import ProcessedFileList from '../components/home/ProcessedFileList';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { processFile } from './actions';
import { db } from '@/lib/firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';

const initialState: ProcessedFile | null = null;

export default function HomePage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [processedFiles, setProcessedFiles] = useState<ProcessedFile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [state, formAction, isPending] = useActionState(processFile, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!user) {
      setIsLoading(false);
      setProcessedFiles([]);
      return;
    }

    setIsLoading(true);
    const q = query(
      collection(db, 'files'), 
      where('userId', '==', user.uid), 
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const files = querySnapshot.docs.map(doc => doc.data() as ProcessedFile);
      setProcessedFiles(files);
      setIsLoading(false);
    }, (error) => {
      console.error("Failed to load processed files:", error);
      toast({ title: "Error", description: "Could not load your files.", variant: "destructive" });
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [user, toast]);

  useEffect(() => {
    if (!state) {
        return;
    }
    
    if (state.status === 'completed') {
      toast({ title: "Success", description: `${state.originalFileName} has been processed.`, variant: "default" });
    } else if (state.status === 'failed') {
      toast({ title: "Processing Failed", description: `An error occurred while processing ${state.originalFileName}.`, variant: "destructive" });
    }
  }, [state, toast]);


  const handleFileSelect = (file: File) => {
    if (!user) {
      toast({ title: "Authentication Error", description: "You must be logged in to upload files.", variant: "destructive" });
      return;
    }

    const formData = new FormData();
    formData.set('file', file);
    formData.set('userId', user.uid);
    formAction(formData);
  };

  if (!user) {
    return (
        <div className="relative isolate overflow-hidden bg-gray-900 py-24 sm:py-32">
            <div
                className="hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl"
                aria-hidden="true"
            >
                <div
                    className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#ff4694] to-[#776fff] opacity-20"
                    style={{
                        clipPath:
                        'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                    }}
                />
            </div>
            <div
                className="absolute -top-52 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:top-[-28rem] sm:ml-16 sm:translate-x-0 sm:transform-gpu"
                aria-hidden="true"
            >
                <div
                    className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#ff4694] to-[#776fff] opacity-20"
                    style={{
                        clipPath:
                        'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                    }}
                />
            </div>
            <div className="mx-auto max-w-2xl text-center">
                 <ShieldCheck className="h-16 w-16 mx-auto text-white/80 mb-6" />
                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
                    Secure Your Data with AI-Powered PII De-identification
                </h1>
                <p className="mt-6 text-lg leading-8 text-gray-300">
                    Automatically detect and redact sensitive information from your documents. Sign in to start protecting your data with our intelligent streaming system.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                    <Button asChild size="lg" className="shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200">
                        <Link href="/login">
                            Get Started <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Your De-identification Hub</h1>
            <p className="mt-3 text-lg leading-7 text-muted-foreground">Upload new files or review previously processed documents below.</p>
        </div>
        <div className="max-w-4xl mx-auto">
            <form ref={formRef} action={formAction} className="w-full">
                <FileUpload onFileSelect={handleFileSelect} isUploading={isPending} />
            </form>
            <ProcessedFileList files={processedFiles} loading={isLoading} />
        </div>
    </div>
  );
}
