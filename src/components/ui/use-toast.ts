import { useState } from 'react';

interface Toast {
    id: number;
    title: string;
    description: string;
    variant: "default" | "destructive";
}

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = (props: Omit<Toast, 'id'>) => {
    setToasts(prev => [...prev, { ...props, id: Date.now() }]);
  };

  return { toast, toasts };
}