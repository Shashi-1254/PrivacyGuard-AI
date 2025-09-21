import { useState, useEffect } from 'react';
import { File } from '@/entities/File';

export function useFiles() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFiles = async () => {
      try {
        // In a real application, you would fetch this from an API
        const mockFiles: File[] = [
          {
            id: '1',
            name: 'document-1.pdf',
            url: '/document-1.pdf',
            status: 'completed',
            createdAt: new Date().toISOString(),
            originalFileName: 'Client_Data_Q3.pdf',
            fileType: 'pdf',
          },
          {
            id: '2',
            name: 'image-1.png',
            url: '/image-1.png',
            status: 'completed',
            createdAt: new Date().toISOString(),
            originalFileName: 'Project_Screenshot_Final.png',
            fileType: 'image',
          },
          {
            id: '3',
            name: 'data.csv',
            url: '/data.csv',
            status: 'processing',
            createdAt: new Date().toISOString(),
            originalFileName: 'Sales_Report_2023.csv',
            fileType: 'csv',
          },
          {
            id: '4',
            name: 'document-2.pdf',
            url: '/document-2.pdf',
            status: 'failed',
            createdAt: new Date().toISOString(),
            originalFileName: 'Internal_Memo.pdf',
            fileType: 'pdf',
          },
        ];
        setFiles(mockFiles);
      } catch (error) {
        console.error("Error fetching files:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFiles();
  }, []);

  return { files, loading };
}
