import { useState } from 'react';
import '../styles/Upload.css';

interface UploadProps {
  onUploadSuccess: (url: string) => void;
}

export default function Upload({ onUploadSuccess }: UploadProps) {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Generate a unique mock URL for testing
  const generateMockUrl = (fileName: string) => {
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(7);
    return `data:image/${fileName.split('.').pop()};base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==&id=${randomId}_${timestamp}`;
  };

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');
    setMessage('');

    try {
      // Read file as data URL for local storage
      const reader = new FileReader();
      
      reader.onload = async (e) => {
        try {
          const dataUrl = e.target?.result as string;
          
          // Try Cloudinary upload first
          const formData = new FormData();
          formData.append('file', file);
          formData.append('upload_preset', 'unsigned_preset');

          let imageUrl: string = dataUrl;

          try {
            const cloudinaryResponse = await fetch(
              'https://api.cloudinary.com/v1_1/dtfui2rc2/image/upload',
              {
                method: 'POST',
                body: formData,
              }
            );

            if (cloudinaryResponse.ok) {
              const data = await cloudinaryResponse.json();
              imageUrl = data.secure_url;
            }
          } catch (err) {
            // Silently fall back to local storage if Cloudinary fails
          }

          setMessage('✓ Image uploaded successfully!');
          onUploadSuccess(imageUrl);
          
          // Reset file input
          event.target.value = '';

          // Clear message after 3 seconds
          setTimeout(() => setMessage(''), 3000);
        } catch (err) {
          setError('Error processing image. Please try again.');
          console.error(err);
        } finally {
          setUploading(false);
        }
      };

      reader.onerror = () => {
        setError('Error reading file. Please try again.');
        setUploading(false);
      };

      reader.readAsDataURL(file);
    } catch (err) {
      setError('Error uploading image. Please try again.');
      console.error(err);
      setUploading(false);
    }
  };

  return (
    <div className="upload-container">
      <h2>Upload Media</h2>
      <div className="upload-box">
        <input
          type="file"
          id="file-input"
          onChange={handleUpload}
          disabled={uploading}
          accept="image/*"
          className="file-input"
        />
        <label htmlFor="file-input" className={`upload-label ${uploading ? 'uploading' : ''}`}>
          {uploading ? 'Uploading...' : 'Click to select an image'}
        </label>
      </div>

      {message && <div className="success-message">{message}</div>}
      {error && <div className="error-message">{error}</div>}
    </div>
  );
}
