import { useEffect, useRef, useState } from 'react';
import type { Resume } from '../types';
import { createEmptyResume, createSampleResume } from '../types';

const STORAGE_KEY = 'resume-builder::resumes::v1';

function load(): Resume[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Resume[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function save(resumes: Resume[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes));
}

export function useResumesStore() {
  const [resumes, setResumes] = useState<Resume[]>(() => {
    const existing = load();
    if (existing.length > 0) return existing;
    const sample = createSampleResume();
    return [sample];
  });

  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => save(resumes), 400);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [resumes]);

  const upsert = (resume: Resume) => {
    setResumes((prev) => {
      const idx = prev.findIndex((r) => r.id === resume.id);
      const updated = { ...resume, updatedAt: Date.now() };
      if (idx === -1) return [updated, ...prev];
      const copy = [...prev];
      copy[idx] = updated;
      return copy;
    });
  };

  const remove = (id: string) => setResumes((prev) => prev.filter((r) => r.id !== id));

  const duplicate = (id: string) => {
    setResumes((prev) => {
      const r = prev.find((x) => x.id === id);
      if (!r) return prev;
      const copy: Resume = {
        ...JSON.parse(JSON.stringify(r)),
        id: crypto.randomUUID(),
        name: `${r.name} (Copy)`,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        favorite: false,
      };
      return [copy, ...prev];
    });
  };

  const toggleFavorite = (id: string) =>
    setResumes((prev) => prev.map((r) => (r.id === id ? { ...r, favorite: !r.favorite } : r)));

  const create = (name?: string) => {
    const r = createEmptyResume(name);
    setResumes((prev) => [r, ...prev]);
    return r;
  };

  const importJSON = (json: string) => {
    const parsed = JSON.parse(json) as Resume | Resume[];
    const arr = Array.isArray(parsed) ? parsed : [parsed];
    setResumes((prev) => [...arr, ...prev]);
  };

  return { resumes, upsert, remove, duplicate, toggleFavorite, create, importJSON };
}
