"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, 
  Maximize2, 
  MoreVertical, 
  Heart, 
  Share2, 
  Trash2, 
  Calendar, 
  HardDrive, 
  Filter, 
  CheckCircle2, 
  X,
  SearchX,
  Info
} from "lucide-react";
import { useState, useMemo } from "react";
import { useStorage, Photo } from "@/lib/storage";
import { useSearch } from "@/lib/store";
import UploadZone from "@/components/UploadZone";
import PhotoViewer from "@/components/PhotoViewer";
import ConfirmationModal from "@/components/ConfirmationModal";

export default function PhotoGrid() {
  const { photos, loading, addPhoto, removePhoto, removeMultiple, toggleFavorite } = useStorage();
  const { searchQuery, currentFilter } = useSearch();
  
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [viewingPhoto, setViewingPhoto] = useState<Photo | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showBatchDeleteConfirm, setShowBatchDeleteConfirm] = useState(false);

  // Filter photos by search query and category
  const filteredPhotos = useMemo(() => {
    let filtered = photos.filter(p => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (currentFilter === 'favorites') {
      filtered = filtered.filter(p => p.isFavorite);
    }
    
    // Add other filters like 'albums', 'trash' if implemented
    
    return filtered;
  }, [photos, searchQuery, currentFilter]);

  const formatSize = (bytes: number) => {
    const mb = bytes / (1024 * 1024);
    return mb.toFixed(1) + " MB";
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
  };

  const toggleSelect = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleBatchDelete = () => {
    removeMultiple(selectedIds);
    setSelectedIds([]);
    setIsSelectionMode(false);
  };

  return (
    <div style={{ padding: '1rem 2rem' }}>
      <header style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        marginBottom: '2.5rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h2 style={{ fontSize: '2.4rem', marginBottom: '0.4rem', fontWeight: 800 }}>Memories</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <HardDrive size={14} /> {filteredPhotos.length} {filteredPhotos.length === 1 ? 'Item' : 'Items'}
            </span>
            {searchQuery && (
              <span style={{ color: 'var(--primary)', fontWeight: 500 }}>
                Results for "{searchQuery}"
              </span>
            )}
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '0.8rem' }}>
           {isSelectionMode ? (
             <>
                <button 
                  className="glass-button" 
                  onClick={() => {
                    setIsSelectionMode(false);
                    setSelectedIds([]);
                  }}
                >
                  <X size={18} /> Cancel
                </button>
                <button 
                  className="glass-button danger" 
                  disabled={selectedIds.length === 0}
                  onClick={() => setShowBatchDeleteConfirm(true)}
                  style={{ 
                    opacity: selectedIds.length === 0 ? 0.5 : 1,
                    background: selectedIds.length > 0 ? 'rgba(239, 68, 68, 0.15)' : 'transparent',
                    color: selectedIds.length > 0 ? 'var(--error)' : 'inherit'
                  }}
                >
                  <Trash2 size={18} /> Delete ({selectedIds.length})
                </button>
             </>
           ) : (
             <>
                <button 
                  className={`glass-button ${isSelectionMode ? 'primary' : ''}`} 
                  onClick={() => setIsSelectionMode(true)}
                >
                  <CheckCircle2 size={18} />
                  Select
                </button>
                <button 
                  className="glass-button primary" 
                  style={{ padding: '0.7rem 1.6rem' }}
                  onClick={() => setIsUploadOpen(true)}
                >
                  <Plus size={20} />
                  Add to Cloud
                </button>
             </>
           )}
        </div>
      </header>

      {loading && photos.length === 0 ? (
        <div className="flex-center" style={{ height: '50vh' }}>
          <div className="animate-spin" style={{ width: '40px', height: '40px', border: '3px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--primary)', borderRadius: '50%' }} />
        </div>
      ) : filteredPhotos.length === 0 ? (
        <div className="flex-center" style={{ height: '50vh', flexDirection: 'column', gap: '1.5rem', opacity: 0.5, textAlign: 'center' }}>
            <SearchX size={64} strokeWidth={1.5} />
            <div>
              <p style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '0.5rem' }}>No memories found</p>
              <p style={{ fontSize: '0.9rem' }}>Try searching with a different name or upload new memories.</p>
            </div>
            <button className="glass-button" onClick={() => setIsUploadOpen(true)}>Upload Now</button>
        </div>
      ) : (
        <div className="gallery-masonry" style={{
          columnCount: 4,
          columnGap: '1.5rem',
          width: '100%'
        }}>
          <AnimatePresence>
            {filteredPhotos.map((photo, i) => {
              const isSelected = selectedIds.includes(photo.id);
              return (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className={`gallery-item glass-card ${isSelected ? 'selected' : ''}`}
                  onClick={(e) => {
                    if (isSelectionMode) {
                      toggleSelect(photo.id, e);
                    } else {
                      setViewingPhoto(photo);
                    }
                  }}
                  style={{
                    marginBottom: '1.5rem',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    position: 'relative',
                    breakInside: 'avoid',
                    border: isSelected ? '2px solid var(--primary)' : '1px solid var(--glass-border)',
                    background: isSelected ? 'rgba(99, 102, 241, 0.15)' : 'rgba(30, 41, 59, 0.4)',
                    boxShadow: isSelected ? '0 0 20px rgba(99, 102, 241, 0.2)' : 'none'
                  }}
                >
                  <img 
                    src={photo.url} 
                    alt={photo.title}
                    style={{
                      width: '100%',
                      display: 'block',
                      transition: 'transform 0.5s ease',
                      filter: isSelected ? 'brightness(0.7)' : 'none'
                    }}
                    className="gallery-img"
                  />
                  
                  {/* Selection Indicator */}
                  {isSelectionMode && (
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      border: '2px solid white',
                      background: isSelected ? 'var(--primary)' : 'rgba(0,0,0,0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 10
                    }}>
                      {isSelected && <CheckCircle2 size={16} color="white" />}
                    </div>
                  )}

                  {!isSelectionMode && (
                    <div className="overlay" style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)',
                      opacity: 0,
                      transition: 'opacity 0.3s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      padding: '1.2rem',
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.2rem', color: 'white' }}>{photo.title}</p>
                          <div style={{ display: 'flex', gap: '0.8rem', fontSize: '0.7rem', opacity: 0.8, color: 'white' }}>
                              <span>{formatSize(photo.size)}</span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button 
                            className="icon-btn danger" 
                            onClick={(e) => {
                              e.stopPropagation();
                              setConfirmDeleteId(photo.id);
                            }}
                          >
                            <Trash2 size={16} />
                          </button>
                          <button 
                            className="icon-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleFavorite(photo.id);
                            }}
                          >
                            <Heart size={16} fill={photo.isFavorite ? "var(--accent)" : "none"} color={photo.isFavorite ? "var(--accent)" : "currentColor"} />
                          </button>
                          <button className="icon-btn"><Maximize2 size={16} /></button>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Modals */}
      <UploadZone 
        isOpen={isUploadOpen} 
        onClose={() => setIsUploadOpen(false)} 
        onUpload={addPhoto} 
      />

      <PhotoViewer 
        photo={viewingPhoto}
        onClose={() => setViewingPhoto(null)}
        onToggleFavorite={toggleFavorite}
        onDelete={(id) => {
            setViewingPhoto(null);
            setConfirmDeleteId(id);
        }}
      />

      <ConfirmationModal 
        isOpen={!!confirmDeleteId}
        onClose={() => setConfirmDeleteId(null)}
        onConfirm={() => {
            if (confirmDeleteId) removePhoto(confirmDeleteId);
        }}
        title="Delete Memory?"
        message="This action cannot be undone. Your memory will be permanently removed from the cloud."
      />

      <ConfirmationModal 
        isOpen={showBatchDeleteConfirm}
        onClose={() => setShowBatchDeleteConfirm(false)}
        onConfirm={handleBatchDelete}
        title={`Delete ${selectedIds.length} Memories?`}
        message={`Are you sure you want to delete these ${selectedIds.length} items? This action is permanent.`}
      />

      <style jsx>{`
        .gallery-item:not(.selected):hover .gallery-img {
          transform: scale(1.03);
        }
        .gallery-item:hover .overlay {
          opacity: 1;
        }
        .icon-btn {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }
        .icon-btn:hover {
          background: rgba(255,255,255,0.2);
          transform: translateY(-2px);
        }
        .icon-btn.danger:hover {
          background: var(--error);
          border-color: var(--error);
        }
        @media (max-width: 1600px) {
          .gallery-masonry { column-count: 3; }
        }
        @media (max-width: 1100px) {
          .gallery-masonry { column-count: 2; }
        }
        @media (max-width: 650px) {
          .gallery-masonry { column-count: 1; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}
