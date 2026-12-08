const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
const ALLOWED_DOC_TYPES = [...ALLOWED_IMAGE_TYPES, 'application/pdf'];

export const cloudinaryConfig = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || '',
  uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || ''
};

export const isCloudinaryConfigured = Boolean(
  cloudinaryConfig.cloudName &&
    cloudinaryConfig.uploadPreset &&
    !cloudinaryConfig.cloudName.includes('your_cloudinary')
);

/**
 * Optimizes a Cloudinary delivery URL with f_auto,q_auto and optional width.
 */
export function optimizeCloudinaryUrl(url, width = 1600) {
  if (!url || typeof url !== 'string') return '';
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url;
  if (url.includes('/upload/f_auto')) return url;
  return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width},c_limit/`);
}

/**
 * Validates and uploads an image or PDF to Cloudinary using an unsigned upload preset.
 * Falls back to a local Data URL in Demo Mode when Cloudinary env vars are not set.
 */
export async function uploadToCloudinary(
  file,
  { folder = 'conwest-cms', allowPdf = false, overrideConfig = null } = {}
) {
  if (!file) throw new Error('No file selected.');
  const allowed = allowPdf ? ALLOWED_DOC_TYPES : ALLOWED_IMAGE_TYPES;
  if (!allowed.includes(file.type)) {
    throw new Error(
      allowPdf
        ? 'Unsupported file type. Allowed: JPG, PNG, WebP, SVG, PDF.'
        : 'Unsupported image type. Allowed: JPG, PNG, WebP, SVG.'
    );
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error('File exceeds the 5 MB upload limit.');
  }

  const cloudName = overrideConfig?.cloudName || cloudinaryConfig.cloudName;
  const uploadPreset = overrideConfig?.uploadPreset || cloudinaryConfig.uploadPreset;

  if (cloudName && uploadPreset && !cloudName.includes('your_cloudinary')) {
    const resourceType = file.type === 'application/pdf' ? 'raw' : 'image';
    const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/${resourceType}/upload`;
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);
    formData.append('folder', folder);

    const response = await fetch(endpoint, { method: 'POST', body: formData });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data?.error?.message || 'Cloudinary upload failed.');
    }
    return {
      url: resourceType === 'image' ? optimizeCloudinaryUrl(data.secure_url) : data.secure_url,
      publicId: data.public_id,
      format: data.format,
      bytes: data.bytes,
      name: file.name,
      provider: 'cloudinary'
    };
  }

  // Safe local preview fallback when Cloudinary env vars are not yet configured
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      resolve({
        url: reader.result,
        publicId: `local_${Date.now()}`,
        format: file.type.split('/')[1] || 'jpg',
        bytes: file.size,
        name: file.name,
        provider: 'local-demo'
      });
    reader.onerror = () => reject(new Error('Failed to read local file.'));
    reader.readAsDataURL(file);
  });
}
