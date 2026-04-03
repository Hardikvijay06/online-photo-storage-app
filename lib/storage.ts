"use client";

import { useState, useEffect } from "react";

export interface Photo {
  id: string;
  url: string;
  title: string;
  size: number;
  type: string;
  createdAt: Date;
  isFavorite: boolean;
}

const STORAGE_KEY = "omnicloud_memories";

export const storageProvider = {
  upload: async (file: File): Promise<Photo> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        resolve({
          id: Math.random().toString(36).substr(2, 9),
          url: base64String, // Store as base64 for local persistence demo
          title: file.name,
          size: file.size,
          type: file.type,
          createdAt: new Date(),
          isFavorite: false
        });
      };
      reader.readAsDataURL(file);
    });
  }
};

export function useStorage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Revive dates
        const revived = parsed.map((p: any) => ({
          ...p,
          createdAt: new Date(p.createdAt)
        }));
        setPhotos(revived);
      } catch (e) {
        console.error("Failed to load memories", e);
      }
    } else {
      // Default mock data if empty
      const mockPhotos: Photo[] = [
        { id: "1", url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff", title: "Neo Speed", size: 1024 * 1024 * 2, type: "image/jpeg", createdAt: new Date(), isFavorite: true },
        { id: "2", url: "https://images.unsplash.com/photo-1551218808-94e220e084d2", title: "Gourmet Experience", size: 1024 * 1024 * 4, type: "image/jpeg", createdAt: new Date(), isFavorite: false },
        { id: "3", url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe", title: "Abstract Flow", size: 1024 * 1024 * 3, type: "image/jpeg", createdAt: new Date(), isFavorite: false },
      ];
      setPhotos(mockPhotos);
    }
    setLoading(false);
  }, []);

  // Save to localStorage whenever photos change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(photos));
    }
  }, [photos, loading]);

  const addPhoto = async (file: File) => {
    setLoading(true);
    try {
      const newPhoto = await storageProvider.upload(file);
      setPhotos(prev => [newPhoto, ...prev]);
    } catch (err) {
      setError("Failed to upload photo");
    } finally {
      setLoading(false);
    }
  };

  const removePhoto = async (id: string) => {
    setPhotos(prev => prev.filter(p => p.id !== id));
  };

  const removeMultiple = async (ids: string[]) => {
    setPhotos(prev => prev.filter(p => !ids.includes(p.id)));
  };

  const toggleFavorite = (id: string) => {
    setPhotos(prev => prev.map(p => 
      p.id === id ? { ...p, isFavorite: !p.isFavorite } : p
    ));
  };

  return { photos, loading, error, addPhoto, removePhoto, removeMultiple, toggleFavorite };
}
