import { useRef, useState, type DragEvent } from 'react';
import { FolderOpen, ImagePlus, Trash2, Upload, X } from 'lucide-react';
import { BUILTIN_ASSETS } from '../../data/defaultSiteData';
import { isSupabaseConfigured } from '../../lib/supabase';
import { optimizeImageFile } from '../../utils/storage';
import { uploadImageToSupabase } from '../../utils/supabaseApi';

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (newSrc: string) => void;
  alt?: string;
  onAltChange?: (newAlt: string) => void;
  hint?: string;
}

export function ImageField({
  label,
  value,
  onChange,
  alt,
  onAltChange,
  hint,
}: ImageFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = async (file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    setUploading(true);
    setUploadError(null);
    try {
      if (isSupabaseConfigured) {
        const publicUrl = await uploadImageToSupabase(file);
        onChange(publicUrl);
      } else {
        const optimized = await optimizeImageFile(file);
        onChange(optimized);
      }
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Could not upload image. Check storage permissions.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    void handleFile(file);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-[#F9FBFA] p-3.5">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#16201B]">{label}</span>
        {hint && <span className="text-[11px] text-[#5B6560]">{hint}</span>}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        {/* Preview + Drop Target */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={`relative flex h-24 w-full shrink-0 items-center justify-center overflow-hidden rounded-lg border-2 border-dashed sm:w-32 ${
            dragActive
              ? 'border-[#193829] bg-[#9DF01B]/20'
              : 'border-slate-300 bg-[#101524]'
          }`}
        >
          {value ? (
            <img
              src={value}
              alt={alt || label}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-1 text-slate-400">
              <ImagePlus className="h-5 w-5" />
              <span className="text-[10px]">No image</span>
            </div>
          )}
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/70 px-2 text-center text-[10px] font-semibold text-white">
              {isSupabaseConfigured ? 'Uploading...' : 'Processing...'}
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                void handleFile(file);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#193829] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#214634] disabled:opacity-60"
            >
              <Upload className="h-3.5 w-3.5 text-[#9DF01B]" />
              {isSupabaseConfigured ? 'Upload to Cloud' : 'Upload Image'}
            </button>
            <button
              type="button"
              onClick={() => setGalleryOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#16201B] transition-colors hover:border-[#193829]"
            >
              <FolderOpen className="h-3.5 w-3.5 text-[#193829]" />
              Choose Existing
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50"
                title="Clear image"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            )}
          </div>

          {uploadError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-[11px] font-medium text-red-700">
              {uploadError}
            </div>
          )}

          <input
            type="text"
            value={value.startsWith('data:') ? '' : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              value.startsWith('data:')
                ? 'Uploaded local image — or paste URL to replace'
                : 'Paste image URL or /images/...'
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-[#16201B] placeholder-slate-400 focus:border-[#193829] focus:outline-none"
          />

          {onAltChange && (
            <input
              type="text"
              value={alt ?? ''}
              onChange={(e) => onAltChange(e.target.value)}
              placeholder="Image alt description"
              className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-[#16201B] placeholder-slate-400 focus:border-[#193829] focus:outline-none"
            />
          )}
        </div>
      </div>

      {/* Built-in Gallery Modal */}
      {galleryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <h3 className="font-heading text-base font-bold text-[#16201B]">
                  Choose From Site Image Library
                </h3>
                <p className="text-xs text-[#5B6560]">
                  Select any built-in asset or upload your own file instead.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#16201B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {BUILTIN_ASSETS.map((asset) => {
                  const selected = value === asset.src;
                  return (
                    <button
                      key={asset.src}
                      type="button"
                      onClick={() => {
                        onChange(asset.src);
                        setGalleryOpen(false);
                      }}
                      className={`group overflow-hidden rounded-xl border text-left transition-all ${
                        selected
                          ? 'border-[#193829] ring-2 ring-[#9DF01B]'
                          : 'border-slate-200 hover:border-[#193829]'
                      }`}
                    >
                      <div className="h-24 w-full overflow-hidden bg-[#101524]">
                        <img
                          src={asset.src}
                          alt={asset.label}
                          className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        />
                      </div>
                      <div className="p-2">
                        <div className="truncate text-[11px] font-semibold text-[#16201B]">
                          {asset.label}
                        </div>
                        <div className="text-[10px] text-[#5B6560]">{asset.category}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
