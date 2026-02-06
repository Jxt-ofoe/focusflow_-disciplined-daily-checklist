
import React from 'react';
import { AppTab } from '../types';

interface LayoutProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ activeTab, setActiveTab, children }) => {
  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col bg-white shadow-xl ring-1 ring-slate-200">
      <header className="px-6 py-4 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <h1 className="text-xl font-bold tracking-tight text-slate-800">FocusFlow</h1>
        <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg text-sm font-medium">
          <button 
            onClick={() => setActiveTab('today')}
            className={`px-3 py-1 rounded-md transition-all ${activeTab === 'today' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Today
          </button>
          <button 
            onClick={() => setActiveTab('stats')}
            className={`px-3 py-1 rounded-md transition-all ${activeTab === 'stats' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Insights
          </button>
        </div>
      </header>

      <main className="flex-1 px-6 py-4">
        {children}
      </main>

      <nav className="p-4 border-t border-slate-100 bg-slate-50/50">
        <p className="text-[10px] text-center text-slate-400 uppercase tracking-widest font-semibold">
          Your Routine, Optimized.
        </p>
      </nav>
    </div>
  );
};

export default Layout;
