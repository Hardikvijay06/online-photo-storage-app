"use client";

import { useDropzone } from "react-dropzone";
import { UploadCloud, X, FileImage, CheckCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";

interface UploadZoneProps {
  onUpload: (file: File) => Promise<void>;
  isOpen: boolean;
  onClose: () => void;
}

export default function UploadZone({ onUpload, isOpen, onClose }: UploadZoneProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    
    setIsUploading(true);
    for (const file of acceptedFiles) {
      await onUpload(file);
    }
    setIsUploading(false);
    setUploadComplete(true);
    
    setTimeout(() => {
      setUploadComplete(false);
      onClose();
    }, 1500);
  }, [onUpload, onClose]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: true
  });

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.4)',
        backdropFilter: 'blur(8px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem'
      }}
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '600px',
          background: 'rgba(15, 23, 42, 0.8)',
          padding: '2.5rem',
          position: 'relative',
          textAlign: 'center'
        }}
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'none',
            border: 'none',
            color: 'rgba(255,255,255,0.4)',
            cursor: 'pointer'
          }}
        >
          <X size={24} />
        </button>

        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Upload Memories</h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '2rem' }}>
            Drag and drop your photos into the unlimited cloud
        </p>

        <div 
          {...getRootProps()} 
          style={{
            border: `2px dashed ${isDragActive ? 'var(--primary)' : 'rgba(255,255,255,0.1)'}`,
            borderRadius: '20px',
            padding: '4rem 2rem',
            background: isDragActive ? 'rgba(99, 102, 241, 0.05)' : 'rgba(255,255,255,0.02)',
            transition: 'all 0.3s ease',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem'
          }}
        >
          <input {...getInputProps()} />
          
          <AnimatePresence mode="wait">
            {isUploading ? (
              <motion.div key="uploading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-center" style={{ flexDirection: 'column', gap: '1rem' }}>
                <Loader2 className="animate-spin" size={48} color="var(--primary)" />
                <p style={{ fontWeight: 500 }}>Syncing with Cloud...</p>
              </motion.div>
            ) : uploadComplete ? (
              <motion.div key="complete" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex-center" style={{ flexDirection: 'column', gap: '1rem' }}>
                <CheckCircle size={48} color="var(--success)" />
                <p style={{ fontWeight: 500, color: 'var(--success)' }}>Memory Secured!</p>
              </motion.div>
            ) : (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-center" style={{ flexDirection: 'column', gap: '1rem' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'rgba(99, 102, 241, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)'
                }}>
                  <UploadCloud size={32} />
                </div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.3rem' }}>
                    {isDragActive ? "Drop them here!" : "Click or drag files"}
                  </p>
                  <p style={{ fontSize: '0.85rem', opacity: 0.5 }}>Supports JPG, PNG, WEBP and more</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.8rem', justifyContent: 'center', opacity: 0.6, fontSize: '0.8rem' }}>
            <FileImage size={16} />
            <span>Files are encrypted before being sent to the cloud.</span>
        </div>
      </motion.div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </motion.div>
  );
}
