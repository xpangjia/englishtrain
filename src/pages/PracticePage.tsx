import { useState, useCallback } from 'react';
import { Volume2, Sparkles, BookOpen, MessageCircle, ChevronRight } from 'lucide-react';
import type { PracticeType, Word, Sentence } from '../types';
import { usePracticeGenerator, WORD_TAGS, SENTENCE_TAGS } from '../hooks/usePracticeGenerator';
import { useToast } from '../components/Toast';
import { speak } from '../utils/speech';

const TAG_COLORS = [
  'bg-violet-50 text-violet-600 border-violet-200',
  'bg-sky-50 text-sky-600 border-sky-200',
  'bg-rose-50 text-rose-600 border-rose-200',
  'bg-amber-50 text-amber-600 border-amber-200',
  'bg-emerald-50 text-emerald-600 border-emerald-200',
  'bg-fuchsia-50 text-fuchsia-600 border-fuchsia-200',
  'bg-cyan-50 text-cyan-600 border-cyan-200',
  'bg-orange-50 text-orange-600 border-orange-200',
  'bg-teal-50 text-teal-600 border-teal-200',
  'bg-indigo-50 text-indigo-600 border-indigo-200',
  'bg-pink-50 text-pink-600 border-pink-200',
];

const TAG_COLORS_SELECTED = [
  'bg-violet-500 text-white border-violet-500',
  'bg-sky-500 text-white border-sky-500',
  'bg-rose-500 text-white border-rose-500',
  'bg-amber-500 text-white border-amber-500',
  'bg-emerald-500 text-white border-emerald-500',
  'bg-fuchsia-500 text-white border-fuchsia-500',
  'bg-cyan-500 text-white border-cyan-500',
  'bg-orange-500 text-white border-orange-500',
  'bg-teal-500 text-white border-teal-500',
  'bg-indigo-500 text-white border-indigo-500',
  'bg-pink-500 text-white border-pink-500',
];

export default function PracticePage() {
  const [practiceType, setPracticeType] = useState<PracticeType>('word');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [started, setStarted] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const {
    currentItem,
    generateNext,
    markCurrentAndNext,
    hasMore,
    remainingCount,
    totalCount,
    isProcessing,
  } = usePracticeGenerator(practiceType, selectedTags);

  const { showToast } = useToast();

  const currentTags = practiceType === 'word' ? WORD_TAGS : SENTENCE_TAGS;

  const handleStart = useCallback(() => {
    const item = generateNext();
    if (item) {
      setStarted(true);
    }
  }, [generateNext]);

  const handleLearnedAndNext = useCallback(() => {
    if (isProcessing) return;
    const next = markCurrentAndNext();
    showToast('已掌握，继续加油！');
    if (!next) {
      setStarted(false);
    }
  }, [markCurrentAndNext, showToast, isProcessing]);

  const handleSkip = useCallback(() => {
    const next = generateNext();
    if (!next) {
      setStarted(false);
      showToast('没有更多内容了', 'error');
    }
  }, [generateNext, showToast]);

  const handleSpeak = useCallback((text: string) => {
    setSpeaking(true);
    speak(text);
    setTimeout(() => setSpeaking(false), 1500);
  }, []);

  const handleTypeChange = useCallback((type: PracticeType) => {
    setPracticeType(type);
    setStarted(false);
    setSelectedTags([]);
  }, []);

  const toggleTag = useCallback((tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
    setStarted(false);
  }, []);

  return (
    <div className="px-5 pt-10 pb-4">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">EnglishTrain</h1>
            <p className="text-xs text-slate-400">每天一点，进步一点</p>
          </div>
        </div>
      </div>

      {/* Mode Switch */}
      <div className="glass-card rounded-2xl p-1.5 flex mb-5">
        {([
          { type: 'word' as const, label: '单词', icon: BookOpen },
          { type: 'sentence' as const, label: '句子', icon: MessageCircle },
        ]).map(({ type, label, icon: Icon }) => (
          <button
            key={type}
            onClick={() => handleTypeChange(type)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${
              practiceType === type
                ? 'bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-md shadow-violet-500/20'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>

      {/* Tag Filter */}
      <div className="mb-5">
        <p className="text-xs font-medium text-slate-400 mb-2.5 px-0.5">选择分类标签筛选</p>
        <div className="flex flex-wrap gap-2">
          {currentTags.map((tag, index) => {
            const isSelected = selectedTags.includes(tag.key);
            const colorIndex = index % TAG_COLORS.length;
            return (
              <button
                key={tag.key}
                onClick={() => toggleTag(tag.key)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                  isSelected
                    ? `${TAG_COLORS_SELECTED[colorIndex]} tag-selected`
                    : `${TAG_COLORS[colorIndex]} hover:opacity-80`
                }`}
              >
                {tag.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Area */}
      {!started ? (
        <div className="flex flex-col items-center mt-6 mb-4">
          {/* Stats */}
          <div className="flex items-center gap-4 mb-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-800">{remainingCount}</p>
              <p className="text-xs text-slate-400">待练习</p>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-300">{totalCount - remainingCount}</p>
              <p className="text-xs text-slate-400">已掌握</p>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={handleStart}
            disabled={!hasMore}
            className={`w-full max-w-[260px] h-14 rounded-2xl text-base font-semibold text-white transition-all duration-200 ${
              hasMore
                ? 'btn-primary'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
            }`}
          >
            {hasMore ? '开始练习' : '已全部掌握'}
          </button>

          {!hasMore && totalCount > 0 && (
            <p className="text-xs text-slate-400 mt-3">去记录页标记「重复练习」可以复习已掌握的内容</p>
          )}
        </div>
      ) : currentItem ? (
        <div className="animate-slide-up">
          {practiceType === 'word' ? (
            <WordCard word={currentItem as Word} speaking={speaking} onSpeak={handleSpeak} />
          ) : (
            <SentenceCard sentence={currentItem as Sentence} speaking={speaking} onSpeak={handleSpeak} />
          )}

          {/* Actions */}
          <div className="flex gap-3 mt-5">
            <button
              onClick={handleLearnedAndNext}
              disabled={isProcessing}
              className="flex-1 h-12 btn-primary rounded-xl font-medium text-white text-sm flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              学会了，下一个
              <ChevronRight size={16} />
            </button>
            <button
              onClick={handleSkip}
              className="w-24 h-12 glass-card rounded-xl text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors active:scale-[0.97]"
            >
              换一个
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ==================== Sub Components ==================== */

function SpeakButton({ text, speaking, onSpeak }: { text: string; speaking: boolean; onSpeak: (t: string) => void }) {
  return (
    <button
      onClick={() => onSpeak(text)}
      className="relative w-10 h-10 rounded-full bg-gradient-to-br from-violet-50 to-indigo-50 flex items-center justify-center text-violet-500 hover:from-violet-100 hover:to-indigo-100 transition-all active:scale-95"
    >
      {speaking && (
        <span className="absolute inset-0 rounded-full bg-violet-300/40 animate-pulse-ring" />
      )}
      <Volume2 size={18} className={`relative z-10 ${speaking ? 'animate-bounce-soft' : ''}`} />
    </button>
  );
}

function WordCard({ word, speaking, onSpeak }: { word: Word; speaking: boolean; onSpeak: (t: string) => void }) {
  return (
    <div className="glass-card rounded-2xl p-6">
      {/* Word */}
      <h2 className="text-3xl font-bold text-slate-800 tracking-tight">{word.word}</h2>

      {/* Phonetic + Speak */}
      <div className="flex items-center gap-3 mt-2.5">
        <span className="text-sm text-slate-400 font-light">{word.phonetic}</span>
        <SpeakButton text={word.word} speaking={speaking} onSpeak={onSpeak} />
      </div>

      {/* Part of Speech */}
      <div className="mt-3">
        <span className="text-xs bg-gradient-to-r from-violet-50 to-indigo-50 text-violet-600 px-2.5 py-1 rounded-lg font-medium border border-violet-100">
          {word.partOfSpeech}
        </span>
      </div>

      {/* Meanings */}
      <ul className="mt-4 space-y-2">
        {word.meanings.map((m, i) => (
          <li key={i} className="flex items-start gap-2.5 text-base text-slate-700">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-violet-400 to-indigo-400 mt-2 shrink-0" />
            {m}
          </li>
        ))}
      </ul>

      {/* Examples */}
      {word.examples.length > 0 && (
        <div className="border-t border-slate-100/80 mt-5 pt-4 space-y-3">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">例句</p>
          {word.examples.map((ex, i) => (
            <div key={i} className="bg-slate-50/70 rounded-xl px-4 py-3">
              <p className="text-sm text-slate-700 leading-relaxed">
                {typeof ex === 'string' ? ex : ex.en}
              </p>
              {typeof ex !== 'string' && ex.zh && (
                <p className="text-xs text-slate-400 mt-1.5">{ex.zh}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SentenceCard({ sentence, speaking, onSpeak }: { sentence: Sentence; speaking: boolean; onSpeak: (t: string) => void }) {
  const difficultyConfig: Record<string, { color: string; label: string }> = {
    easy: { color: 'bg-emerald-50 text-emerald-600 border-emerald-200', label: '简单' },
    medium: { color: 'bg-amber-50 text-amber-600 border-amber-200', label: '中等' },
    hard: { color: 'bg-rose-50 text-rose-600 border-rose-200', label: '进阶' },
  };

  const categoryLabels: Record<string, string> = {
    greeting: '问候', daily: '日常', social: '社交', polite: '礼貌',
    travel: '旅行', business: '商务', academic: '学术', emotion: '情感', shopping: '购物',
  };

  const diff = difficultyConfig[sentence.difficulty];

  return (
    <div className="glass-card rounded-2xl p-6">
      {/* Sentence */}
      <p className="text-xl leading-8 font-semibold text-slate-800">{sentence.sentence}</p>

      {/* Speak */}
      <div className="mt-3">
        <SpeakButton text={sentence.sentence} speaking={speaking} onSpeak={onSpeak} />
      </div>

      {/* Translation */}
      <div className="bg-slate-50/70 rounded-xl px-4 py-3 mt-4">
        <p className="text-base text-slate-600">{sentence.translation}</p>
      </div>

      {/* Tags */}
      <div className="flex gap-2 mt-4 flex-wrap">
        <span className="text-xs border px-2.5 py-1 rounded-lg font-medium bg-violet-50 text-violet-600 border-violet-200">
          {categoryLabels[sentence.category] || sentence.category}
        </span>
        {diff && (
          <span className={`text-xs border px-2.5 py-1 rounded-lg font-medium ${diff.color}`}>
            {diff.label}
          </span>
        )}
      </div>
    </div>
  );
}
