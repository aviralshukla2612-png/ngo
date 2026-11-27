'use client';

import React, { useRef } from 'react';
import {
  Image as ImageIcon,
  FileText,
  Home,
  FileBadge,
  Upload,
  CheckCircle2,
  X,
  FileCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface DocumentSlotData {
  uploaded: boolean;
  fileName?: string;
  fileSize?: string;
  previewUrl?: string;
}

export interface DocumentsState {
  photo: DocumentSlotData;
  idProof: DocumentSlotData;
  addressProof: DocumentSlotData;
  other: DocumentSlotData;
}

interface IndividualDocumentUploadProps {
  documents: DocumentsState;
  onChange: (updated: DocumentsState) => void;
  className?: string;
}

export const defaultDocumentsState: DocumentsState = {
  photo: { uploaded: true, fileName: 'member_photo.jpg', fileSize: '1.2 MB' },
  idProof: { uploaded: true, fileName: 'aadhaar_card.pdf', fileSize: '850 KB' },
  addressProof: { uploaded: true, fileName: 'address_ration_card.pdf', fileSize: '1.4 MB' },
  other: { uploaded: true, fileName: 'income_affidavit.pdf', fileSize: '650 KB' },
};

export const IndividualDocumentUpload: React.FC<IndividualDocumentUploadProps> = ({
  documents,
  onChange,
  className,
}) => {
  const photoInputRef = useRef<HTMLInputElement>(null);
  const idProofInputRef = useRef<HTMLInputElement>(null);
  const addressProofInputRef = useRef<HTMLInputElement>(null);
  const otherInputRef = useRef<HTMLInputElement>(null);

  const slots = [
    {
      key: 'photo' as const,
      label: 'Photo',
      icon: ImageIcon,
      accept: 'image/jpeg,image/png,image/webp',
      inputRef: photoInputRef,
      defaultName: 'member_photo.jpg',
      prompt: 'Upload Photo (JPG/PNG)',
    },
    {
      key: 'idProof' as const,
      label: 'ID Proof',
      icon: FileText,
      accept: '.pdf,image/jpeg,image/png',
      inputRef: idProofInputRef,
      defaultName: 'aadhaar_card.pdf',
      prompt: 'Upload Aadhaar/Voter ID',
    },
    {
      key: 'addressProof' as const,
      label: 'Address Proof',
      icon: Home,
      accept: '.pdf,image/jpeg,image/png',
      inputRef: addressProofInputRef,
      defaultName: 'address_ration_card.pdf',
      prompt: 'Upload Electricity/Ration',
    },
    {
      key: 'other' as const,
      label: 'Other',
      icon: FileBadge,
      accept: '.pdf,image/jpeg,image/png',
      inputRef: otherInputRef,
      defaultName: 'other_document.pdf',
      prompt: 'Upload Certificate/Form',
    },
  ];

  const handleFileSelected = (slotKey: keyof DocumentsState, file: File) => {
    const sizeStr =
      file.size > 1024 * 1024
        ? (file.size / (1024 * 1024)).toFixed(1) + ' MB'
        : Math.round(file.size / 1024) + ' KB';

    let previewUrl: string | undefined = undefined;
    if (file.type.startsWith('image/')) {
      previewUrl = URL.createObjectURL(file);
    }

    onChange({
      ...documents,
      [slotKey]: {
        uploaded: true,
        fileName: file.name,
        fileSize: sizeStr,
        previewUrl,
      },
    });
  };

  const handleRemove = (slotKey: keyof DocumentsState, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange({
      ...documents,
      [slotKey]: {
        uploaded: false,
        fileName: undefined,
        fileSize: undefined,
        previewUrl: undefined,
      },
    });
  };

  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-slate-800">
          Upload Documents *
        </label>
        <span className="text-[10px] text-slate-400 font-medium">
          Click each box below to upload or update individual document
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {slots.map((slot) => {
          const doc = documents[slot.key];
          const Icon = slot.icon;
          const isUploaded = doc?.uploaded;

          return (
            <div
              key={slot.key}
              onClick={() => slot.inputRef.current?.click()}
              className={cn(
                'group relative p-2.5 rounded-xl border flex flex-col items-center justify-between text-center transition-all cursor-pointer min-h-[96px] select-none',
                isUploaded
                  ? 'bg-amber-50/80 border-[#C6973F] text-amber-950 font-bold shadow-xs hover:bg-amber-100/70 hover:shadow-sm'
                  : 'bg-white border-dashed border-slate-300 text-slate-500 hover:border-[#C6973F] hover:bg-amber-50/30'
              )}
              title={`Click to upload or update ${slot.label}`}
            >
              {/* Hidden Individual File Input */}
              <input
                ref={slot.inputRef}
                type="file"
                accept={slot.accept}
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleFileSelected(slot.key, e.target.files[0]);
                  }
                }}
                className="hidden"
              />

              {/* Top Row: Icon + Label + Status */}
              <div className="flex flex-col items-center gap-1 w-full">
                <div className="flex items-center justify-center gap-1">
                  <Icon
                    className={cn(
                      'w-4 h-4',
                      isUploaded ? 'text-[#C6973F]' : 'text-slate-400 group-hover:text-[#C6973F]'
                    )}
                  />
                  <span className="text-[11px] font-bold">
                    {slot.label} {isUploaded ? '✓' : ''}
                  </span>
                </div>

                {/* Subtitle / File Name Pill */}
                {isUploaded ? (
                  <div className="w-full mt-1">
                    <span
                      className="block truncate max-w-full text-[9px] font-semibold text-amber-900 bg-white/90 px-1.5 py-0.5 rounded border border-[#C6973F]/40 shadow-2xs"
                      title={doc.fileName || slot.defaultName}
                    >
                      {doc.fileName || slot.defaultName}
                    </span>
                    {doc.fileSize && (
                      <span className="block text-[8px] text-amber-800/80 mt-0.5">
                        {doc.fileSize}
                      </span>
                    )}
                  </div>
                ) : (
                  <span className="text-[9px] text-slate-400 mt-1 flex items-center justify-center gap-1">
                    <Upload className="w-2.5 h-2.5" />
                    <span>Upload File</span>
                  </span>
                )}
              </div>

              {/* Bottom Action Strip: Update / Remove */}
              <div className="mt-1.5 w-full flex items-center justify-center gap-1 pt-1 border-t border-[#C6973F]/20 text-[9px]">
                {isUploaded ? (
                  <div className="flex items-center gap-1.5">
                    <span className="text-[#C6973F] hover:underline font-semibold flex items-center gap-0.5">
                      <Upload className="w-2.5 h-2.5" />
                      Update
                    </span>
                    <span className="text-slate-300">|</span>
                    <button
                      type="button"
                      onClick={(e) => handleRemove(slot.key, e)}
                      className="text-red-500 hover:text-red-700 font-semibold flex items-center gap-0.5 cursor-pointer"
                      title={`Remove ${slot.label}`}
                    >
                      <X className="w-2.5 h-2.5" />
                      Clear
                    </button>
                  </div>
                ) : (
                  <span className="text-slate-400 group-hover:text-[#C6973F] font-medium text-[9px]">
                    Click to browse
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
