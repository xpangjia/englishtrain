import { useState, useCallback, useMemo } from 'react';
import type { Word, Sentence, PracticeType } from '../types';
import { words } from '../data/words';
import { sentences } from '../data/sentences';
import { usePracticeRecords } from './usePracticeRecords';
import { randomPick } from '../utils/helpers';

export const WORD_TAGS = [
  { key: 'daily', label: '日常' },
  { key: 'social', label: '社交' },
  { key: 'polite', label: '礼貌' },
  { key: 'food', label: '食物' },
  { key: 'travel', label: '旅行' },
  { key: 'business', label: '商务' },
  { key: 'academic', label: '学术' },
  { key: 'emotion', label: '情感' },
  { key: 'technology', label: '科技' },
  { key: 'health', label: '健康' },
  { key: 'nature', label: '自然' },
] as const;

export const SENTENCE_TAGS = [
  { key: 'greeting', label: '问候' },
  { key: 'daily', label: '日常' },
  { key: 'social', label: '社交' },
  { key: 'polite', label: '礼貌' },
  { key: 'travel', label: '旅行' },
  { key: 'business', label: '商务' },
  { key: 'academic', label: '学术' },
  { key: 'emotion', label: '情感' },
  { key: 'shopping', label: '购物' },
] as const;

export function usePracticeGenerator(practiceType: PracticeType, selectedTags: string[]) {
  const { practicedContentIds, addRecord } = usePracticeRecords();
  const [currentItem, setCurrentItem] = useState<Word | Sentence | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const availableItems = useMemo(() => {
    let items: (Word | Sentence)[];

    if (practiceType === 'word') {
      items = words;
      if (selectedTags.length > 0) {
        items = (items as Word[]).filter((w) =>
          selectedTags.some((tag) => w.tags.includes(tag))
        );
      }
    } else {
      items = sentences;
      if (selectedTags.length > 0) {
        items = (items as Sentence[]).filter((s) =>
          selectedTags.some((tag) => s.tags.includes(tag) || s.category === tag)
        );
      }
    }

    return items;
  }, [practiceType, selectedTags]);

  const remainingItems = useMemo(() => {
    return availableItems.filter((item) => !practicedContentIds.has(item.id));
  }, [availableItems, practicedContentIds]);

  const totalCount = availableItems.length;
  const remainingCount = remainingItems.length;
  const hasMore = remainingCount > 0;

  const generateNext = useCallback(() => {
    const next = randomPick(remainingItems);
    setCurrentItem(next ?? null);
    return next ?? null;
  }, [remainingItems]);

  const markCurrentAndNext = useCallback(() => {
    if (!currentItem || isProcessing) return null;
    setIsProcessing(true);

    const content = practiceType === 'word'
      ? (currentItem as Word).word
      : (currentItem as Sentence).sentence;

    addRecord({
      type: practiceType,
      contentId: currentItem.id,
      content,
    });

    // Generate next after a tiny delay to prevent double-click
    const remaining = availableItems.filter(
      (item) => !practicedContentIds.has(item.id) && item.id !== currentItem.id
    );
    const next = randomPick(remaining);
    setCurrentItem(next ?? null);
    setIsProcessing(false);
    return next ?? null;
  }, [currentItem, isProcessing, practiceType, addRecord, availableItems, practicedContentIds]);

  return {
    currentItem,
    generateNext,
    markCurrentAndNext,
    hasMore,
    totalCount,
    remainingCount,
    isProcessing,
  };
}
