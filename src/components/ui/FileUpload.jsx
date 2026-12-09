import { useRef, useState } from 'react';
import { FileCheck2, UploadCloud, X } from 'lucide-react';

export function FileUpload({
  label = 'Upload supporting file (Simulated)',
  accept = 'image/*,.pdf',
  value,
  onChange,
  hint = 'Simulated upload — stores file name & preview metadata locally.',
}) {
  const inputRef = useRef(null);
  const [fileName, setFileName] = useState(value || '');

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    onChange?.({
      fileName: file.name,
      sizeKB: Math.max(12, Math.round(file.size / 1024)),
      type: file.type || 'application/octet-stream',
    });
  };

  const clearFile = () => {
    setFileName('');
    if (inputRef.current) inputRef.current.value = '';
    onChange?.(null);
  };

  return (
    <div className="w-full">
      {label && <p className="text-sm font-medium text-ink mb-1.5">{label}</p>}
      <div className="rounded-card border border-dashed border-surface-border bg-surface-muted/40 p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-aqua-50 dark:bg-aqua-900/40 text-aqua-600 dark:text-aqua-300 flex items-center justify-center shrink-0">
            {fileName ? <FileCheck2 className="w-5 h-5" /> : <UploadCloud className="w-5 h-5" />}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-ink truncate">
              {fileName || 'Choose image or PDF document'}
            </p>
            <p className="text-xs text-ink-muted truncate">{hint}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {fileName && (
            <button
              type="button"
              onClick={clearFile}
              aria-label="Remove file"
              className="p-1.5 rounded-lg text-ink-muted hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-surface-card border border-surface-border text-ink hover:bg-surface-muted transition-colors"
          >
            {fileName ? 'Replace' : 'Browse'}
          </button>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFile}
          className="hidden"
        />
      </div>
    </div>
  );
}
