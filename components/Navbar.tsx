"use client";

import { Search, Bell, User, Cloud, LogOut, Settings, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearch } from "@/lib/store";
import { useAuth } from "@/lib/AuthContext";
import { useState } from "react";
import AccountModal from "./AccountModal";

export default function Navbar() {
  const { searchQuery, setSearchQuery } = useSearch();
  const { user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <nav className="glass" style={{
      height: '70px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 2rem',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      borderBottom: '1px solid var(--glass-border)',
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '300px' }}>
        <div style={{
          background: 'var(--primary)',
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px var(--primary-glow)'
        }}>
          <Cloud size={18} color="white" />
        </div>
        <h1 style={{ fontSize: '1.2rem', margin: 0 }}>OmniCloud</h1>
      </div>

      <div style={{ flex: 1, maxWidth: '600px', position: 'relative' }}>
        <Search size={18} style={{
          position: 'absolute',
          left: '12px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'rgba(255,255,255,0.4)'
        }} />
        <input 
          type="text" 
          placeholder="Search your memories..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: '100%',
            padding: '0.7rem 1rem 0.7rem 2.8rem',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--glass-border)',
            borderRadius: '12px',
            color: 'white',
            outline: 'none',
            fontSize: '0.9rem',
            transition: 'all 0.2s'
          }}
          className="search-input"
        />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', width: '300px', justifyContent: 'flex-end' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '2px' }}>
          <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {getGreeting()}
          </span>
          <span style={{ fontSize: '0.9rem', color: 'white', fontWeight: '700' }}>
            {user?.username || "Guest User"}
          </span>
        </div>

        <div style={{ position: 'relative' }}>
          <div 
            onClick={() => setShowDropdown(!showDropdown)}
            style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '12px', 
              background: 'linear-gradient(45deg, var(--primary), var(--accent))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              border: '2px solid var(--glass-border-bright)',
              transition: 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
            }}
          >
            <User size={20} color="white" />
          </div>

          <AnimatePresence>
            {showDropdown && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                style={{
                  position: 'absolute',
                  top: '55px',
                  right: 0,
                  width: '240px',
                  background: 'rgba(23, 23, 33, 0.95)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '16px',
                  padding: '0.75rem',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                  zIndex: 200
                }}
              >
                <div style={{ padding: '0.5rem 0.75rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: '0.5rem' }}>
                  <p style={{ margin: 0, color: 'white', fontWeight: '600', fontSize: '0.9rem' }}>{user?.username}</p>
                  <p style={{ margin: 0, color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem' }}>Pro Plan Dashboard</p>
                </div>

                <div 
                  onClick={() => { setShowDropdown(false); setShowAccountModal(true); }}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', borderRadius: '12px', cursor: 'pointer', color: 'rgba(255,255,255,0.6)', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)'; (e.currentTarget as HTMLElement).style.color = 'white'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.6)'; }}
                >
                  <Settings size={18} />
                  <span style={{ fontSize: '0.9rem' }}>Account Settings</span>
                </div>

                <div 
                  onClick={() => { setShowDropdown(false); logout(); }}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', borderRadius: '12px', cursor: 'pointer', color: '#ff6b6b', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255, 107, 107, 0.1)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  <LogOut size={18} />
                  <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Logout</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      <AccountModal isOpen={showAccountModal} onClose={() => setShowAccountModal(false)} />
      
      <style jsx>{`
        .search-input:focus {
          background: rgba(255,255,255,0.08);
          border-color: var(--primary);
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.2);
        }
      `}</style>
    </nav>
  );
}
