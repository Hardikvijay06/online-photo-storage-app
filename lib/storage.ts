"use client";

import { useState, useEffect, useCallback } from "react";

export interface Photo {
  id: string;
  url: string;
  title: string;
  size: number;
  type: string;
  createdAt: Date;
  isFavorite: boolean;
}

const DB_NAME = "OmniCloudDB";
const STORE_NAME = "memories";
const DB_VERSION = 1;

// IndexedDB Helper
const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event: any) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

const getAllFromDB = async (): Promise<Photo[]> => {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();

    request.onsuccess = () => {
      // Revive dates
      const photos = request.result.map(p => ({
        ...p,
        createdAt: new Date(p.createdAt)
      }));
      resolve(photos);
    };
    request.onerror = () => reject(request.error);
  });
};

const saveToDB = async (photo: Photo): Promise<void> => {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.put(photo);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

const removeFromDB = async (id: string): Promise<void> => {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

const removeMultipleFromDB = async (ids: string[]): Promise<void> => {
  const db = await initDB();
  const transaction = db.transaction(STORE_NAME, "readwrite");
  const store = transaction.objectStore(STORE_NAME);
  
  return new Promise((resolve, reject) => {
    ids.forEach(id => store.delete(id));
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
};

export const storageProvider = {
  upload: async (file: File): Promise<Photo> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        resolve({
          id: Math.random().toString(36).substr(2, 9),
          url: base64String, // Using IDB allows storing these larger strings safely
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

  // Load from IndexedDB (with migration from localStorage)
  useEffect(() => {
    const loadData = async () => {
      try {
        let dbPhotos = await getAllFromDB();
        
        // Migration logic
        const legacyData = localStorage.getItem("omnicloud_memories");
        if (legacyData && dbPhotos.length === 0) {
          console.log("Migrating legacy memories to IndexedDB...");
          const parsed = JSON.parse(legacyData);
          for (const p of parsed) {
             const photo = { ...p, createdAt: new Date(p.createdAt) };
             await saveToDB(photo);
             dbPhotos.push(photo);
          }
          localStorage.removeItem("omnicloud_memories");
          console.log("Migration complete.");
        }

        if (dbPhotos.length === 0) {
          // Default mock data
          const mockPhotos: Photo[] = [
            { id: "1", url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff", title: "Neo Speed", size: 1024 * 1024 * 2, type: "image/jpeg", createdAt: new Date(), isFavorite: true },
            { id: "2", url: "https://images.unsplash.com/photo-1551218808-94e220e084d2", title: "Gourmet Experience", size: 1024 * 1024 * 4, type: "image/jpeg", createdAt: new Date(), isFavorite: false },
            { id: "3", url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe", title: "Abstract Flow", size: 1024 * 1024 * 3, type: "image/jpeg", createdAt: new Date(), isFavorite: false },
          ];
          for (const mock of mockPhotos) {
            await saveToDB(mock);
          }
          dbPhotos = mockPhotos;
        }

        setPhotos(dbPhotos);
      } catch (err) {
        console.error("Failed to load memories", err);
        setError("Failed to load memories from storage");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const addPhoto = async (file: File) => {
    setLoading(true);
    try {
      const newPhoto = await storageProvider.upload(file);
      await saveToDB(newPhoto);
      setPhotos(prev => [newPhoto, ...prev]);
    } catch (err) {
      console.error("Upload failed", err);
      setError("Failed to upload photo");
    } finally {
      setLoading(false);
    }
  };

  const removePhoto = async (id: string) => {
    try {
      await removeFromDB(id);
      setPhotos(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const removeMultiple = async (ids: string[]) => {
    try {
      await removeMultipleFromDB(ids);
      setPhotos(prev => prev.filter(p => !ids.includes(p.id)));
    } catch (err) {
      console.error("Batch delete failed", err);
    }
  };

  const toggleFavorite = async (id: string) => {
    const photo = photos.find(p => p.id === id);
    if (photo) {
      const updated = { ...photo, isFavorite: !photo.isFavorite };
      try {
        await saveToDB(updated);
        setPhotos(prev => prev.map(p => p.id === id ? updated : p));
      } catch (err) {
        console.error("Favorite toggle failed", err);
      }
    }
  };

  return { photos, loading, error, addPhoto, removePhoto, removeMultiple, toggleFavorite };
}
