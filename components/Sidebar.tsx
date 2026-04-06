"use client";

import { 
  Camera, 
  LayoutGrid, 
  FolderHeart, 
  Share2, 
  Trash2, 
  Settings, 
  Cloud,
  ChevronRight,
  HardDrive,
  Heart
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/AuthContext";
import { useStorage } from "@/lib/storage";
import { useSearch } from "@/lib/store";
import { useMemo } from "react";

const menuItems = [
  { icon: LayoutGrid, label: "All Photos", active: true, id: 'all' },
  { icon: Heart, label: "Favorites", active: false, id: 'favorites' },
  { icon: FolderHeart, label: "Albums", active: false, id: 'albums' },
  { icon: Share2, label: "Shared", active: false, id: 'shared' },
  { icon: Trash2, label: "Trash", active: false, id: 'trash' },
];

export default function Sidebar() {
  const { user } = useAuth();
  const { photos } = useStorage();
  const { currentFilter, setCurrentFilter } = useSearch();

  const storageUsageMeter = useMemo(() => {
    const totalBytes = photos.reduce((acc, photo) => acc + photo.size, 0);
    const totalGB = totalBytes / (1024 * 1024 * 1024);
    // Display purposes: high limit to simulate "Unlimited" as requested
    const limitGB = 1024; 
    const percentage = Math.min((totalGB / limitGB) * 100, 100);
    
    return {
      used: totalGB.toFixed(2),
      percentage: percentage + "%",
      limitText: "1 TB"
    };
  }, [photos]);
  return (
    <aside className="glass" style={{
      width: '280px',
      height: 'calc(100vh - 70px)',
      padding: '2rem 1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem',
      position: 'fixed',
      left: 0,
      top: '70px',
      borderRight: '1px solid var(--glass-border)',
      borderTop: 'none',
      borderBottom: 'none',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', paddingLeft: '0.8rem' }}>
          Library
        </p>
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
    {menuItems.map((item, i) => {
      const isActive = currentFilter === item.id;
      return (
        <motion.div
          key={i}
          whileHover={{ x: 5 }}
          onClick={() => setCurrentFilter(item.id)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.8rem 1rem',
            borderRadius: '12px',
            cursor: 'pointer',
            background: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
            color: isActive ? 'var(--primary)' : 'rgba(255,255,255,0.7)',
            transition: 'all 0.2s',
            fontWeight: isActive ? 600 : 400,
          }}
          className={isActive ? 'sidebar-active' : ''}
        >
          <item.icon size={20} />
          <span style={{ fontSize: '0.95rem' }}>{item.label}</span>
          {isActive && <div style={{ marginLeft: 'auto', width: '4px', height: '4px', background: 'var(--primary)', borderRadius: '50%', boxShadow: '0 0 10px var(--primary)' }} />}
        </motion.div>
      );
    })}
  </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
         <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', paddingLeft: '0.8rem' }}>
          Filters
        </p>
        <div style={{ paddingLeft: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div className="filter-item">Videos</div>
            <div className="filter-item">People</div>
            <div className="filter-item">Places</div>
            <div className="filter-item">Recent</div>
        </div>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <div className="glass-card" style={{ padding: '1.2rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
            <div style={{ 
              width: '32px', 
              height: '32px', 
              borderRadius: '8px', 
              background: 'rgba(6, 182, 212, 0.1)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: 'var(--secondary)'
            }}>
              <HardDrive size={18} />
            </div>
            <div style={{ fontSize: '0.85rem' }}>
              <div style={{ fontWeight: 600 }}>Unlimted Cloud</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.6 }}>Infinite capacity</div>
            </div>
          </div>
          
          <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', position: 'relative', overflow: 'hidden', marginBottom: '0.5rem' }}>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: storageUsageMeter.percentage }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{ 
                height: '100%', 
                background: 'linear-gradient(to right, var(--primary), var(--secondary))', 
                borderRadius: '10px',
                boxShadow: '0 0 10px var(--primary)'
              }} 
            />
          </div>
          
          <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', textAlign: 'right' }}>
            {storageUsageMeter.used} GB used of <span style={{ color: 'var(--secondary)', fontWeight: 600 }}>{storageUsageMeter.limitText}</span>
          </p>
        </div>
      </div>

      <style jsx>{`
        .filter-item {
            font-size: 0.9rem;
            color: rgba(255,255,255,0.6);
            cursor: pointer;
            transition: color 0.2s;
        }
        .filter-item:hover {
            color: white;
        }
        .sidebar-active {
            border: 1px solid rgba(99, 102, 241, 0.2);
        }
      `}</style>
    </aside>
  );
}
