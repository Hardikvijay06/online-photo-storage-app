"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  User, 
  Shield, 
  Trash2, 
  HardDrive, 
  AlertTriangle,
  LogOut,
  ChevronRight
} from "lucide-react";

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AccountModal({ isOpen, onClose }: AccountModalProps) {
  const { user, deleteAccount, logout } = useAuth();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!deletePassword) {
      setError("Please enter your password to confirm");
      return;
    }
    setDeleting(true);
    const result = await deleteAccount(deletePassword);
    if (result.error) {
      setError(result.error);
      setDeleting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 500,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem'
        }}>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(8px)'
            }}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            style={{
              width: '100%',
              maxWidth: '500px',
              background: 'rgba(23, 23, 33, 0.9)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '24px',
              padding: '2rem',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
              position: 'relative',
              zIndex: 501,
              color: 'white'
            }}
          >
            <button 
              onClick={onClose}
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                background: 'rgba(255,255,255,0.05)',
                border: 'none',
                borderRadius: '50%',
                padding: '0.4rem',
                cursor: 'pointer',
                color: 'rgba(255,255,255,0.4)',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = 'white'}
              onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'}
            >
              <X size={20} />
            </button>

            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.25rem' }}>Account Settings</h2>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>Manage your profile and security</p>
            </div>

            {!showDeleteConfirm ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* User Info Section */}
                <div style={{ 
                  background: 'rgba(255,255,255,0.03)', 
                  border: '1px solid rgba(255,255,255,0.05)', 
                  borderRadius: '16px', 
                  padding: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem'
                }}>
                  <div style={{ 
                    width: '56px', 
                    height: '56px', 
                    borderRadius: '16px', 
                    background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <User size={28} color="white" />
                  </div>
                  <div>
                    <p style={{ margin: 0, fontWeight: 700, fontSize: '1.1rem' }}>{user?.username}</p>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>Member since {new Date().toLocaleDateString()}</p>
                  </div>
                </div>

                <div style={{ marginTop: '1rem' }}>
                  <h3 style={{ fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Storage Plan</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem 0' }}>
                    <HardDrive size={20} color="var(--primary)" />
                    <span style={{ fontSize: '0.95rem' }}>OmniCloud Pro Expansion</span>
                    <span style={{ marginLeft: 'auto', background: 'rgba(6,182,212,0.1)', color: 'var(--secondary)', padding: '2px 8px', borderRadius: '8px', fontSize: '0.75rem' }}>Active</span>
                  </div>
                </div>

                <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  <button 
                    onClick={() => setShowDeleteConfirm(true)}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: 'rgba(255, 107, 107, 0.05)',
                      border: '1px solid rgba(255, 107, 107, 0.1)',
                      borderRadius: '12px',
                      color: '#ff6b6b',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.background = 'rgba(255, 107, 107, 0.1)'}
                    onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.background = 'rgba(255, 107, 107, 0.05)'}
                  >
                    <Trash2 size={18} />
                    Delete Account
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ 
                  background: 'rgba(255, 107, 107, 0.1)', 
                  border: '1px solid rgba(255, 107, 107, 0.2)', 
                  borderRadius: '16px', 
                  padding: '1.25rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem'
                }}>
                  <AlertTriangle size={24} color="#ff6b6b" style={{ flexShrink: 0 }} />
                  <div>
                    <h3 style={{ margin: '0 0 0.25rem', fontSize: '1rem', fontWeight: 700, color: '#ff6b6b' }}>Warning: Permanent Action</h3>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'rgba(255,107,107,0.8)', lineHeight: '1.5' }}>
                      Deleting your account will permanently remove all your photos, albums, and settings. This cannot be undone.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>Confirm with Password</label>
                  <input 
                    type="password"
                    placeholder="Enter your password"
                    value={deletePassword}
                    onChange={(e) => setDeletePassword(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      color: 'white',
                      outline: 'none'
                    }}
                  />
                  {error && <p style={{ margin: 0, fontSize: '0.8rem', color: '#ff6b6b' }}>{error}</p>}
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button 
                    onClick={() => { setShowDeleteConfirm(false); setError(null); }}
                    style={{
                      flex: 1,
                      padding: '1rem',
                      background: 'rgba(255,255,255,0.05)',
                      border: 'none',
                      borderRadius: '12px',
                      color: 'white',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleDelete}
                    disabled={deleting}
                    style={{
                      flex: 1,
                      padding: '1rem',
                      background: '#ff6b6b',
                      border: 'none',
                      borderRadius: '12px',
                      color: 'white',
                      fontWeight: 700,
                      cursor: deleting ? 'not-allowed' : 'pointer',
                      opacity: deleting ? 0.7 : 1
                    }}
                  >
                    {deleting ? "Deleting..." : "Delete Account"}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
