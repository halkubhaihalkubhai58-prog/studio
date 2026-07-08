'use client';

import { useSyncExternalStore, useCallback } from 'react';

export interface Reminder {
  id: string;
  title: string;
  dueDate?: string;
  done: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'sahayak-reminders';

let cache: Reminder[] | null = null;
const listeners = new Set<() => void>();

function readStorage(): Reminder[] {
  if (typeof window === 'undefined') return [];
  if (cache !== null) return cache;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    cache = raw ? (JSON.parse(raw) as Reminder[]) : [];
  } catch {
    cache = [];
  }
  return cache;
}

function writeStorage(next: Reminder[]) {
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage unavailable — keep in-memory only
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): Reminder[] {
  return readStorage();
}

const emptyList: Reminder[] = [];

function getServerSnapshot(): Reminder[] {
  return emptyList;
}

export function addReminder(title: string, dueDate?: string): Reminder {
  const reminder: Reminder = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: title.trim(),
    dueDate,
    done: false,
    createdAt: new Date().toISOString(),
  };
  writeStorage([reminder, ...readStorage()]);
  return reminder;
}

export function toggleReminder(id: string) {
  writeStorage(
    readStorage().map((r) => (r.id === id ? { ...r, done: !r.done } : r)),
  );
}

export function deleteReminder(id: string) {
  writeStorage(readStorage().filter((r) => r.id !== id));
}

export function getReminders(): Reminder[] {
  return readStorage();
}

export function useReminders() {
  const reminders = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const add = useCallback((title: string, dueDate?: string) => addReminder(title, dueDate), []);
  const toggle = useCallback((id: string) => toggleReminder(id), []);
  const remove = useCallback((id: string) => deleteReminder(id), []);

  return { reminders, add, toggle, remove };
}
