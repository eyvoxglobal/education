import React, { useState } from 'react';
import { CloudUpload, Image as ImageIcon, Loader2 } from 'lucide-react';
import { uploadToCloudinary, isCloudinaryConfigured } from '../config/cloudinary';
import { useCMS } from '../context/CMSContext';

export default function ImageUploader({
  label = 'Image',
  value = '',
  onChange,
  folder = 'conwest-cms',
  allowPdf = false
}) {
  const { registerMedia, showToast } = useCMS();
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const result = await uploadToCloudinary(file, { folder, allowPdf });
      onChange(result.url);
      await registerMedia(result);
      showToast(
        result.provider === 'cloudinary'
          ? 'Uploaded to Cloudinary & optimized'
          : 'Loaded image (Local Demo Mode — configure Cloudinary for cloud hosting)'
      );
    } catch (err) {
      showToast(err.message || 'Upload failed', 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium uppercase tracking-wider text-[#6B6E6D]">{label}</label>
        <span className="text-[11px] text-[#6B6E6D]">
          {isCloudinaryConfigured ? 'Cloudinary Connected' : 'Local Demo Fallback'}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        {value ? (
          <img
            src={value}
            alt={label}
            className="w-20 h-14 object-cover rounded-lg border border-black/10 bg-[#F0F2F1] shrink-0"
          />
        ) : (
          <div className="w-20 h-14 rounded-lg border border-dashed border-black/20 bg-[#F7F7F6] flex items-center justify-center text-[#6B6E6D] shrink-0">
            <ImageIcon className="w-5 h-5" />
          </div>
        )}

        <div className="flex-1 w-full space-y-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste Cloudinary URL or upload below..."
            className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-white focus:outline-none focus:border-[#1A1A1A]"
          />
          <label className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1A1A] text-white text-xs font-medium cursor-pointer hover:bg-[#FF8200] transition-colors">
            {uploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <CloudUpload className="w-3.5 h-3.5" />
            )}
            {uploading ? 'Uploading...' : 'Upload via Cloudinary'}
            <input
              type="file"
              accept={allowPdf ? 'image/*,application/pdf' : 'image/*'}
              onChange={handleFile}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
