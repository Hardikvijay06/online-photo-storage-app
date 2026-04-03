"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, X } from "lucide-react";

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'info';
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  type = 'danger'
}: ConfirmationModalProps) {
  if (!isOpen) return null;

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
          background: 'rgba(0,0,0,0.4)',
          backdropFilter: 'blur(8px)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem'
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="glass-card"
          style={{
            width: '100%',
            maxWidth: '400px',
            background: 'rgba(15, 23, 42, 0.9)',
            padding: '2rem',
            position: 'relative',
            textAlign: 'center'
          }}
          onClick={e => e.stopPropagation()}
        >
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: type === 'danger' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(99, 102, 241, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: type === 'danger' ? 'var(--error)' : 'var(--primary)',
            margin: '0 auto 1.5rem auto'
          }}>
            <AlertCircle size={24} />
          </div>

          <h2 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{title}</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '2rem', fontSize: '0.95rem' }}>
            {message}
          </p>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              className="glass-button" 
              style={{ flex: 1, justifyContent: 'center' }}
              onClick={onClose}
            >
              {cancelText}
            </button>
            <button 
              className="glass-button primary" 
              style={{ 
                flex: 1, 
                justifyContent: 'center',
                background: type === 'danger' ? 'var(--error)' : 'var(--primary)',
                boxShadow: type === 'danger' ? '0 0 15px rgba(239, 68, 68, 0.3)' : '0 0 15px var(--primary-glow)'
              }}
              onClick={() => {
                onConfirm();
                onClose();
              }}
            >
              {confirmText}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
