import { useCallback, useMemo } from 'react';
import type { PracticeRecord } from '../types';
import { useLocalStorage } from './useLocalStorage';
import { generateId, formatDate } from '../utils/helpers';

export function usePracticeRecords() {
  const [records, setRecords] = useLocalStorage<PracticeRecord[]>('practice-records', []);

  const addRecord = useCallback((record: Omit<PracticeRecord, 'id' | 'practicedAt' | 'markedForRepeat'>) => {
    const newRecord: PracticeRecord = {
      ...record,
      id: generateId(),
      practicedAt: new Date().toISOString(),
      markedForRepeat: false,
    };
    setRecords((prev) => [...prev, newRecord]);
    return newRecord;
  }, [setRecords]);

  const removeRecord = useCallback((id: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  }, [setRecords]);

  const toggleRepeat = useCallback((id: string) => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, markedForRepeat: !r.markedForRepeat } : r))
    );
  }, [setRecords]);

  const getRecordsByDate = useCallback((): Map<string, PracticeRecord[]> => {
    const grouped = new Map<string, PracticeRecord[]>();
    for (const record of records) {
      const dateKey = formatDate(record.practicedAt);
      const existing = grouped.get(dateKey) || [];
      existing.push(record);
      grouped.set(dateKey, existing);
    }
    return grouped;
  }, [records]);

  const isContentPracticed = useCallback((contentId: string): boolean => {
    return records.some((r) => r.contentId === contentId && !r.markedForRepeat);
  }, [records]);

  const clearAllRecords = useCallback(() => {
    setRecords([]);
  }, [setRecords]);

  const practicedContentIds = useMemo(() => {
    const ids = new Set<string>();
    for (const r of records) {
      if (!r.markedForRepeat) {
        ids.add(r.contentId);
      }
    }
    return ids;
  }, [records]);

  return {
    records,
    addRecord,
    removeRecord,
    toggleRepeat,
    getRecordsByDate,
    isContentPracticed,
    clearAllRecords,
    practicedContentIds,
  };
}
