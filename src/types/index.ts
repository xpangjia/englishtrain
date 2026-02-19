export interface WordExample {
  en: string;
  zh: string;
}

export interface Word {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  meanings: string[];
  examples: (WordExample | string)[];
  tags: string[];
}

export interface Sentence {
  id: string;
  sentence: string;
  translation: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[];
}

export type PracticeType = 'word' | 'sentence';

export interface PracticeRecord {
  id: string;
  type: PracticeType;
  contentId: string;
  content: string; // 单词或句子文本
  practicedAt: string; // ISO date string
  markedForRepeat: boolean;
}
