"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, Share2, Download, Info, Calendar, FileType, HardDrive, Trash2 } from "lucide-react";
import { Photo } from "@/lib/storage";

interface PhotoViewerProps {
  photo: Photo | null;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function PhotoViewer({
  photo,
  onClose,
  onToggleFavorite,
  onDelete
}: PhotoViewerProps) {
  if (!photo) return null;

  const formatSize = (bytes: number) => {
    const mb = bytes / (1024 * 1024);
    return mb.toFixed(1) + " MB";
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <AnimatePresence>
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
          background: 'rgba(5, 7, 10, 0.95)',
          backdropFilter: 'blur(12px)',
          zIndex: 3000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem'
        }}
        onClick={onClose}
      >
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--glass-border)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            cursor: 'pointer',
            zIndex: 10
          }}
        >
          <X size={20} />
        </button>

        <div style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          maxWidth: '1400px',
          gap: '2rem'
        }} onClick={e => e.stopPropagation()}>
          
          {/* Main Image View */}
          <div style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '24px',
            overflow: 'hidden',
            position: 'relative',
            border: '1px solid var(--glass-border)'
          }}>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={photo.url}
              alt={photo.title}
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain'
              }}
            />
          </div>

          {/* Details Sidebar */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="glass-card"
            style={{
              width: '380px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid var(--glass-border)'
            }}
          >
            <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', fontWeight: 700 }}>{photo.title}</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button 
                  className="glass-button" 
                  style={{ flex: 1, justifyContent: 'center' }}
                  onClick={() => onToggleFavorite(photo.id)}
                >
                  <Heart size={18} fill={photo.isFavorite ? "var(--accent)" : "none"} color={photo.isFavorite ? "var(--accent)" : "currentColor"} />
                  {photo.isFavorite ? "Unfavor" : "Favorite"}
                </button>
                <button className="glass-button" style={{ flex: 1, justifyContent: 'center' }}>
                  <Share2 size={18} />
                  Share
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Information
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  <DetailItem icon={Calendar} label="Date Created" value={formatDate(photo.createdAt)} />
                  <DetailItem icon={HardDrive} label="File Size" value={formatSize(photo.size)} />
                  <DetailItem icon={FileType} label="File Type" value={photo.type.split('/')[1].toUpperCase()} />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
               <button 
                className="glass-button danger" 
                style={{ flex: 1, justifyContent: 'center', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)' }}
                onClick={() => onDelete(photo.id)}
              >
                <Trash2 size={18} />
                Delete
              </button>
              <button 
                className="glass-button primary" 
                style={{ flex: 1, justifyContent: 'center' }}
              >
                <Download size={18} />
                Download
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function DetailItem({ icon: Icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      <div style={{ 
        width: '32px', 
        height: '32px', 
        borderRadius: '8px', 
        background: 'rgba(255,255,255,0.05)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        opacity: 0.6
      }}>
        <Icon size={16} />
      </div>
      <div>
        <div style={{ fontSize: '0.75rem', opacity: 0.5 }}>{label}</div>
        <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>{value}</div>
      </div>
    </div>
  );
}
