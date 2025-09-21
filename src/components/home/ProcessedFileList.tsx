"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { FileText, Image as ImageIcon, Clock, CheckCircle, XCircle, Eye, AlertTriangle, Loader2, FileSpreadsheet, Inbox } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import AnonymizationResult from './AnonymizationResult';
import { ProcessedFile } from '@/entities/ProcessedFile';
import { cn } from '@/lib/utils';

interface ProcessedFileListProps {
  files: ProcessedFile[];
  loading: boolean;
}

export default function ProcessedFileList({ files, loading }: ProcessedFileListProps) {
  const [selectedFile, setSelectedFile] = useState<ProcessedFile | null>(null);

  const getStatusVisuals = (status: string) => {
    switch (status) {
      case 'completed':
        return { icon: <CheckCircle className="h-4 w-4 text-green-500" />, color: "bg-green-500/10 text-green-700 dark:text-green-400" };
      case 'processing':
        return { icon: <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />, color: "bg-blue-500/10 text-blue-700 dark:text-blue-400" };
      case 'failed':
        return { icon: <XCircle className="h-4 w-4 text-red-500" />, color: "bg-red-500/10 text-red-700 dark:text-red-400" };
      default:
        return { icon: <Clock className="h-4 w-4 text-slate-500" />, color: "bg-slate-500/10 text-slate-600 dark:text-slate-400" };
    }
  };

  const getFileIcon = (fileType: string) => {
    const classNames = "h-7 w-7 p-1.5 rounded-md bg-background shadow-sm";
    switch (fileType) {
      case 'image':
        return <ImageIcon className={cn(classNames, "text-blue-500")} />;
      case 'pdf':
        return <FileText className={cn(classNames, "text-red-500")} />;
      case 'csv':
        return <FileSpreadsheet className={cn(classNames, "text-green-600")} />;
      default:
        return <FileText className={cn(classNames, "text-slate-500")} />;
    }
  };

  const renderSkeleton = () => (
    [...Array(3)].map((_, i) => (
      <div key={i} className="flex items-center justify-between p-4 bg-background/50 rounded-lg shadow-sm animate-pulse">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
          <div className="space-y-2">
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40"></div>
            <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-28"></div>
          </div>
        </div>
        <div className="h-8 w-24 bg-slate-200 dark:bg-slate-700 rounded-md"></div>
      </div>
    ))
  );

  const renderEmptyState = () => (
    <div className="text-center py-16 px-6 border-2 border-dashed border-border rounded-xl bg-background/30">
      <Inbox className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
      <h3 className="text-xl font-semibold text-foreground">No Files Yet</h3>
      <p className="text-sm text-muted-foreground mt-2">Your processed documents will appear here once you upload them.</p>
    </div>
  );

  return (
    <Card className="bg-transparent border-0 shadow-none">
      <CardHeader className="px-0">
        <CardTitle className="text-2xl font-bold text-foreground">Processing History</CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        <div className="space-y-4">
          {loading ? renderSkeleton() :
            (files || []).length === 0 ? renderEmptyState() :
            (files || []).map((file) => {
              const { icon, color } = getStatusVisuals(file.status);
              return (
              <div key={file.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-lg bg-card/80 backdrop-blur-sm border border-border shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                <div className="flex items-center gap-4 flex-1 min-w-0 mb-3 sm:mb-0">
                  {getFileIcon(file.fileType)}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground truncate">{file.originalFileName}</p>
                    <p className="text-xs text-muted-foreground">
                      Uploaded {formatDistanceToNow(new Date(file.createdAt), { addSuffix: true })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 w-full sm:w-auto justify-between">
                  <Badge className={cn("gap-2 text-xs font-medium py-1 px-2 rounded-full", color)}>
                    {icon}
                    <span className="capitalize">{file.status}</span>
                  </Badge>
                  {file.status === 'completed' && (
                    <Dialog onOpenChange={(isOpen) => !isOpen && setSelectedFile(null)}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" onClick={() => setSelectedFile(file)} className="shadow-sm hover:shadow-md">
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl w-[95vw]">
                        <DialogHeader>
                          <DialogTitle>Anonymization Result: {selectedFile?.originalFileName}</DialogTitle>
                        </DialogHeader>
                        {selectedFile && <AnonymizationResult file={selectedFile} />}
                      </DialogContent>
                    </Dialog>
                  )}
                  {file.status === 'failed' && (
                     <Badge variant="destructive" className="gap-1 text-xs">
                        <AlertTriangle className="h-3 w-3" />
                        Failed
                      </Badge>
                  )}
                </div>
              </div>
            )})
          }
        </div>
      </CardContent>
    </Card>
  );
}
