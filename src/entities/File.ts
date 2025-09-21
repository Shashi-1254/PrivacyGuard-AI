export interface File {
    id: string;
    name: string;
    url: string;
    status: 'processing' | 'completed' | 'failed';
    createdAt: string;
    originalFileName: string;
    fileType: string;
  }
  