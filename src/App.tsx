import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PracticePage from './pages/PracticePage';
import RecordsPage from './pages/RecordsPage';
import BottomNav from './components/BottomNav';
import { ToastProvider } from './components/Toast';

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <div className="min-h-screen pb-20 max-w-xl mx-auto relative">
          <Routes>
            <Route path="/" element={<PracticePage />} />
            <Route path="/records" element={<RecordsPage />} />
          </Routes>
          <BottomNav />
        </div>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
