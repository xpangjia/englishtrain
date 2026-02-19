import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Trash2, RotateCcw, ChevronDown } from 'lucide-react';
import { usePracticeRecords } from '../hooks/usePracticeRecords';
import { useToast } from '../components/Toast';
import { formatTime } from '../utils/helpers';
import type { PracticeRecord } from '../types';

export default function RecordsPage() {
  const { records, getRecordsByDate, toggleRepeat, removeRecord } = usePracticeRecords();
  const { showToast } = useToast();
  const navigate = useNavigate();

  if (records.length === 0) {
    return <EmptyState onNavigate={() => navigate('/')} />;
  }

  const grouped = getRecordsByDate();
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  const formatDateLabel = (dateKey: string) => {
    if (dateKey === today) return '今天';
    if (dateKey === yesterday) return '昨天';
    const d = new Date(dateKey);
    return `${d.getMonth() + 1}月${d.getDate()}日`;
  };

  const practicedCount = records.filter((r) => !r.markedForRepeat).length;
  const repeatCount = records.filter((r) => r.markedForRepeat).length;

  return (
    <div className="px-5 pt-10 pb-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-bold text-slate-800">练习记录</h1>
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span>已练 <strong className="text-violet-500">{practicedCount}</strong></span>
          {repeatCount > 0 && (
            <span>待复习 <strong className="text-amber-500">{repeatCount}</strong></span>
          )}
        </div>
      </div>

      {/* Records by Date */}
      <div className="space-y-5">
        {Array.from(grouped.entries())
          .sort(([a], [b]) => b.localeCompare(a))
          .map(([dateKey, items]) => (
            <div key={dateKey}>
              <h2 className="text-xs font-semibold text-slate-400 mb-2 px-1 uppercase tracking-wider">
                {formatDateLabel(dateKey)}
              </h2>
              <div className="glass-card rounded-2xl divide-y divide-slate-100/60 overflow-hidden">
                {items
                  .sort((a, b) => new Date(b.practicedAt).getTime() - new Date(a.practicedAt).getTime())
                  .map((record) => (
                    <RecordItem
                      key={record.id}
                      record={record}
                      onToggleRepeat={() => {
                        toggleRepeat(record.id);
                        showToast(record.markedForRepeat ? '已取消重复' : '已标记为待复习');
                      }}
                      onRemove={() => {
                        removeRecord(record.id);
                        showToast('已删除');
                      }}
                    />
                  ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

function RecordItem({
  record,
  onToggleRepeat,
  onRemove,
}: {
  record: PracticeRecord;
  onToggleRepeat: () => void;
  onRemove: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="px-4 py-3">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left flex items-start justify-between gap-3"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-slate-700 truncate">{record.content}</p>
            {record.markedForRepeat && (
              <span className="shrink-0 text-[10px] bg-amber-50 text-amber-500 px-1.5 py-0.5 rounded font-medium border border-amber-200">
                待复习
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] text-slate-300">{formatTime(record.practicedAt)}</span>
          <span
            className={`text-[10px] px-1.5 py-0.5 rounded font-medium border ${
              record.type === 'word'
                ? 'bg-violet-50 text-violet-500 border-violet-200'
                : 'bg-sky-50 text-sky-500 border-sky-200'
            }`}
          >
            {record.type === 'word' ? '词' : '句'}
          </span>
          <ChevronDown
            size={14}
            className={`text-slate-300 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      {expanded && (
        <div className="flex gap-2 mt-3 animate-fade-in">
          <button
            onClick={onToggleRepeat}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all active:scale-95 ${
              record.markedForRepeat
                ? 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                : 'bg-violet-50 text-violet-600 border-violet-200 hover:bg-violet-100'
            }`}
          >
            <RotateCcw size={13} />
            {record.markedForRepeat ? '取消复习' : '标记复习'}
          </button>
          <button
            onClick={onRemove}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-rose-50 text-rose-500 border border-rose-200 hover:bg-rose-100 transition-all active:scale-95"
          >
            <Trash2 size={13} />
            删除
          </button>
        </div>
      )}
    </div>
  );
}

function EmptyState({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="px-5 pt-10 pb-4">
      <h1 className="text-xl font-bold text-slate-800 mb-6">练习记录</h1>
      <div className="flex flex-col items-center justify-center pt-16">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-100 to-indigo-100 flex items-center justify-center mb-5 shadow-lg shadow-violet-100/50">
          <BookOpen size={32} className="text-violet-400" />
        </div>
        <p className="text-base font-semibold text-slate-600">还没有练习记录</p>
        <p className="text-sm text-slate-400 mt-1.5">去开始第一次练习吧</p>
        <button
          onClick={onNavigate}
          className="mt-6 px-8 py-3 btn-primary rounded-xl text-white text-sm font-medium"
        >
          开始练习
        </button>
      </div>
    </div>
  );
}
