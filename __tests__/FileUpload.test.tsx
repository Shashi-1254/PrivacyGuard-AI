import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FileUpload from '@/components/home/FileUpload';

describe('FileUpload', () => {
  it('renders the upload button', () => {
    render(<FileUpload onFileSelect={() => {}} isUploading={false} />);
    
    const uploadText = screen.getByText(/Drag & drop a file, or click to select/i);
    expect(uploadText).toBeInTheDocument();
  });

  it('updates the text when a file is dragged over', () => {
    const { container } = render(<FileUpload onFileSelect={() => {}} isUploading={false} />);
    
    const dropzone = container.querySelector('.relative.flex.flex-col.items-center');
    if (dropzone) {
      fireEvent.dragEnter(dropzone);
    }

    const uploadText = screen.getByText(/Release to upload the file/i);
    expect(uploadText).toBeInTheDocument();
  });

  it('reverts the text when the dragged file leaves', () => {
    const { container } = render(<FileUpload onFileSelect={() => {}} isUploading={false} />);
    
    const dropzone = container.querySelector('.relative.flex.flex-col.items-center');
    if (dropzone) {
      fireEvent.dragEnter(dropzone);
      fireEvent.dragLeave(dropzone);
    }

    const uploadText = screen.getByText(/Drag & drop a file, or click to select/i);
    expect(uploadText).toBeInTheDocument();
  });

  it('calls onFileSelect when a file is chosen', () => {
    const onFileSelect = jest.fn();
    const { container } = render(<FileUpload onFileSelect={onFileSelect} isUploading={false} />);

    const file = new File(['hello'], 'hello.png', { type: 'image/png' });
    const input = container.querySelector('input[type="file"]');
    if (input) {
        fireEvent.change(input, { target: { files: [file] } });
    }

    expect(onFileSelect).toHaveBeenCalledWith(file);
  });

  it('displays an error message for unsupported file types', () => {
    const onFileSelect = jest.fn();
    const { container } = render(<FileUpload onFileSelect={onFileSelect} isUploading={false} />);

    const file = new File(['hello'], 'hello.gif', { type: 'image/gif' });
    const input = container.querySelector('input[type="file"]');
    if (input) {
        fireEvent.change(input, { target: { files: [file] } });
    }

    const errorMessage = screen.getByText(/Unsupported file type: image\/gif/i);
    expect(errorMessage).toBeInTheDocument();
  });
});
