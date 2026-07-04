"use client";

import { useState, useRef, type DragEvent, type ChangeEvent } from "react";
import { Upload, X, File, AlertCircle } from "lucide-react";

interface FileUploadProps {
  label?: string;
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  maxFiles?: number;
  value?: File[];
  onChange?: (files: File[]) => void;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export function FileUpload({
  label,
  accept,
  multiple = false,
  maxSize,
  maxFiles,
  value = [],
  onChange,
  error,
  disabled,
  className = "",
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [fileErrors, setFileErrors] = useState<string[]>([]);

  const processFiles = (fileList: FileList) => {
    const files = Array.from(fileList);
    const errors: string[] = [];
    const valid: File[] = [];

    const remaining = maxFiles ? maxFiles - value.length : Infinity;

    files.slice(0, remaining).forEach((f) => {
      if (maxSize && f.size > maxSize) {
        errors.push(`${f.name}: حجم فایل بیش از حد مجاز است`);
        return;
      }
      valid.push(f);
    });

    if (files.length > remaining) {
      errors.push(`حداکثر ${maxFiles} فایل مجاز است`);
    }

    setFileErrors(errors);
    if (valid.length > 0) {
      const updated = multiple ? [...value, ...valid] : valid;
      onChange?.(updated);
    }
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (disabled) return;
    processFiles(e.dataTransfer.files);
  };

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) processFiles(e.target.files);
    e.target.value = "";
  };

  const removeFile = (index: number) => {
    const updated = value.filter((_, i) => i !== index);
    onChange?.(updated);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className={className}>
      {label && (
        <p className="text-xs font-bold mb-1.5" style={{ color: "var(--text-primary)" }}>
          {label}
        </p>
      )}

      <div
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={[
          "relative rounded-2xl border-2 border-dashed p-6 text-center cursor-pointer",
          "transition-all duration-300",
          dragOver ? "border-(--accent) bg-(--accent)/5 scale-[1.01]" : "",
          disabled ? "opacity-50 cursor-not-allowed" : "hover:border-(--accent)/50",
        ].join(" ")}
        style={{
          background: dragOver
            ? "rgba(45,212,191,0.05)"
            : "var(--glass-bg)",
          borderColor: dragOver
            ? "var(--accent)"
            : error
              ? "rgba(239,68,68,0.4)"
              : "var(--glass-border)",
          backdropFilter: dragOver ? "blur(12px) saturate(180%)" : "blur(8px) saturate(160%)",
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className="hidden"
          onChange={handleInput}
          aria-label={label || "Upload file"}
        />
        <div className="flex flex-col items-center gap-2">
          <div
            className="p-3 rounded-xl transition-all duration-300"
            style={{
              background: dragOver ? "rgba(45,212,191,0.15)" : "rgba(45,212,191,0.08)",
              color: dragOver ? "var(--accent)" : "var(--accent)",
              transform: dragOver ? "scale(1.1)" : "scale(1)",
            }}
          >
            <Upload className="w-5 h-5" />
          </div>
          <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
            {dragOver ? "فایل را رها کنید" : "فایل را بکشید و رها کنید یا کلیک کنید"}
          </p>
          <p className="text-[11px]" style={{ color: "var(--text-secondary)" }}>
            {accept || "همه فرمت‌ها"}
            {maxSize && ` — حداکثر ${formatSize(maxSize)}`}
          </p>
        </div>
      </div>

      {fileErrors.map((err, i) => (
        <p key={i} className="text-[11px] font-medium mt-1.5 flex items-center gap-1" style={{ color: "rgb(239,68,68)" }}>
          <AlertCircle className="w-3 h-3" />
          {err}
        </p>
      ))}

      {error && (
        <p className="text-[11px] font-medium mt-1.5 flex items-center gap-1" style={{ color: "rgb(239,68,68)" }}>
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}

      {value.length > 0 && (
        <ul className="mt-3 space-y-2">
          {value.map((file, i) => (
            <li
              key={`${file.name}-${i}`}
              className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 glass text-sm transition-all duration-200 hover:border-(--accent)/30"
              style={{ border: "1px solid var(--glass-border)" }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <File className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
                <span className="truncate font-medium" style={{ color: "var(--text-primary)" }}>
                  {file.name}
                </span>
                <span className="text-[10px] shrink-0" style={{ color: "var(--text-secondary)" }}>
                  {formatSize(file.size)}
                </span>
              </div>
              {!disabled && (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                  className="p-1 rounded-lg hover:bg-red-500/10 transition-colors"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
