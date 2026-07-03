import React, { useState } from 'react';
import { Upload, FileText, CheckCircle } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  uploadedAt: Date;
}

export const DocumentUpload: React.FC = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files;
    if (!selected?.length) return;

    setUploading(true);
    await new Promise((r) => setTimeout(r, 600));

    const newFiles: UploadedFile[] = Array.from(selected).map((f) => ({
      name: f.name,
      size: f.size,
      type: f.type,
      uploadedAt: new Date(),
    }));
    setFiles((prev) => [...prev, ...newFiles]);
    setUploading(false);
    e.target.value = '';
  };

  const formatSize = (bytes: number) =>
    bytes < 1024 ? `${bytes} B` : bytes < 1048576 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / 1048576).toFixed(1)} MB`;

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-2xl mx-auto">
      <div className="flex items-center gap-3">
        <Upload className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Document Upload</h1>
          <p className="text-slate-500 text-xs mt-0.5">Upload transaction and identity documents.</p>
        </div>
      </div>

      <Card className="glass-card">
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-xl p-10 cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition">
          <Upload className="h-10 w-10 text-slate-400 mb-3" />
          <p className="text-sm font-semibold text-slate-700">Drop files here or click to browse</p>
          <p className="text-xs text-slate-400 mt-1">PDF, JPG, PNG up to 10MB</p>
          <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={handleFileChange} />
        </label>
        {uploading && <p className="text-sm text-blue-600 mt-3 text-center">Uploading...</p>}
      </Card>

      {files.length > 0 && (
        <Card className="glass-card">
          <h3 className="font-bold text-slate-900 text-sm mb-4">Uploaded Files ({files.length})</h3>
          <div className="flex flex-col gap-3">
            {files.map((f, i) => (
              <div key={`${f.name}-${i}`} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{f.name}</p>
                    <p className="text-xs text-slate-500">{formatSize(f.size)}</p>
                  </div>
                </div>
                <Badge variant="success">
                  <CheckCircle className="h-3 w-3 mr-1" /> Uploaded
                </Badge>
              </div>
            ))}
          </div>
          <Button variant="secondary" className="w-full mt-4" onClick={() => setFiles([])}>
            Clear All
          </Button>
        </Card>
      )}
    </div>
  );
};

export default DocumentUpload;
