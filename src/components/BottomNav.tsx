import { useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, ClipboardList } from 'lucide-react';

const tabs = [
  { path: '/', label: '练习', icon: BookOpen },
  { path: '/records', label: '记录', icon: ClipboardList },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40">
      <div className="max-w-xl mx-auto bg-white/80 backdrop-blur-xl border-t border-slate-100/60 flex items-center justify-around h-16 pb-safe">
        {tabs.map((tab) => {
          const active = location.pathname === tab.path;
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center gap-1 px-8 py-2 transition-all duration-200 ${
                active ? 'text-violet-500' : 'text-slate-300 hover:text-slate-400'
              }`}
            >
              <tab.icon size={22} strokeWidth={active ? 2.2 : 1.8} />
              <span className={`text-[10px] ${active ? 'font-semibold' : 'font-medium'}`}>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
