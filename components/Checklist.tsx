
import React, { useState, useEffect } from 'react';
import { DailyLog } from '../types';
import { getDailyMotivation } from '../services/geminiService';

interface ChecklistProps {
  log: DailyLog;
  allLogs: DailyLog[];
  onToggleTask: (id: string) => void;
  onCloseDay: (failed?: boolean) => void;
}

const Checklist: React.FC<ChecklistProps> = ({ log, allLogs, onToggleTask, onCloseDay }) => {
  const [motivation, setMotivation] = useState<string>('');
  const [loadingMot, setLoadingMot] = useState<boolean>(true);

  const mandatoryTasks = log.tasks.filter(t => t.type === 'mandatory');
  const allMandatoryDone = mandatoryTasks.every(t => t.isCompleted);
  const progress = Math.round((log.tasks.filter(t => t.isCompleted).length / log.tasks.length) * 100);

  useEffect(() => {
    const fetchMotivation = async () => {
      setLoadingMot(true);
      const mot = await getDailyMotivation(allLogs);
      setMotivation(mot);
      setLoadingMot(false);
    };
    fetchMotivation();
  }, [allLogs.length]);

  return (
    <div className="space-y-6">
      <header className="space-y-2 animate-slide-up">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Study Protocol</h2>
            <p className="text-sm font-bold text-indigo-600 uppercase tracking-widest">{new Date(log.date).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</p>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-slate-400 block uppercase">Efficiency</span>
            <span className="text-xl font-black text-slate-800 tabular-nums">{progress}%</span>
          </div>
        </div>
        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 to-indigo-700 transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1)" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <section className="space-y-3">
        {log.tasks.map((task, index) => (
          <div 
            key={task.id} 
            style={{ animationDelay: `${index * 50}ms` }}
            className={`stagger-item animate-slide-up group flex items-center gap-4 p-4 rounded-2xl border transition-all duration-500 ease-out hover:scale-[1.01] active:scale-[0.99] ${
              task.isCompleted 
                ? 'bg-slate-50 border-slate-100 opacity-60' 
                : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
            }`}
          >
            <button 
              disabled={log.isDayClosed}
              onClick={() => onToggleTask(task.id)}
              className={`relative h-10 px-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all duration-300 overflow-hidden ${
                task.isCompleted 
                  ? 'bg-green-600 text-white shadow-lg shadow-green-100 animate-pop' 
                  : 'bg-slate-100 text-slate-500 hover:bg-indigo-600 hover:text-white hover:shadow-lg hover:shadow-indigo-100'
              }`}
            >
              <span className={`transition-all duration-300 ${task.isCompleted ? 'translate-y-[-100%] opacity-0' : 'translate-y-0 opacity-100'}`}>
                Mark Done
              </span>
              <span className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${task.isCompleted ? 'translate-y-0 opacity-100' : 'translate-y-[100%] opacity-0'}`}>
                <svg className="w-5 h-5 animate-check" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </span>
            </button>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className={`font-bold text-sm truncate transition-all duration-500 ${task.isCompleted ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                  {task.name}
                </h3>
                {task.isCarryOver && (
                  <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 text-[9px] font-black uppercase ring-1 ring-amber-200">CarryOver</span>
                )}
                {task.type === 'mandatory' && !task.isCompleted && (
                  <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)] animate-pulse"></span>
                )}
              </div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">
                {task.plannedStartTime} — {task.plannedEndTime} <span className="mx-1 text-slate-200">•</span> {task.type}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section className="animate-slide-up" style={{ animationDelay: '300ms' }}>
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center gap-4 group">
          <div className="shrink-0 w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-indigo-400">
             <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
             </svg>
          </div>
          <div className="flex-1">
            <span className="block text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-0.5">Daily Command</span>
            {loadingMot ? (
              <div className="h-4 w-3/4 bg-slate-200 rounded animate-pulse"></div>
            ) : (
              <p className="text-[11px] font-black text-slate-700 uppercase leading-tight tracking-tight group-hover:text-indigo-600 transition-colors">
                {motivation}
              </p>
            )}
          </div>
        </div>
      </section>

      {!log.isDayClosed && (
        <section className="pt-2 animate-slide-up" style={{ animationDelay: '400ms' }}>
          {allMandatoryDone ? (
            <button 
              onClick={() => onCloseDay(false)}
              className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-[0.2em] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95 group"
            >
              <span className="group-hover:tracking-[0.3em] transition-all duration-500">Seal Academic Record</span>
            </button>
          ) : (
            <div className="bg-slate-50 rounded-3xl p-8 text-center border-2 border-dashed border-slate-200 group">
              <div className="w-12 h-12 bg-slate-200 rounded-full mx-auto mb-4 flex items-center justify-center text-slate-400 group-hover:scale-110 group-hover:bg-red-50 group-hover:text-red-400 transition-all duration-500">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <p className="text-slate-800 text-sm font-black uppercase tracking-widest mb-1">Protocol Locked</p>
              <p className="text-[11px] font-bold text-slate-400 mb-6 uppercase">Complete mandatory tasks to continue</p>
              <button 
                onClick={() => onCloseDay(true)}
                className="px-4 py-2 text-[10px] font-black uppercase text-slate-300 hover:text-red-500 transition-colors tracking-widest"
              >
                End Day as Failure
              </button>
            </div>
          )}
        </section>
      )}

      {log.isDayClosed && (
        <div className={`p-8 rounded-3xl text-center border-4 animate-slide-up ${log.failed ? 'bg-red-50 border-red-100 text-red-800' : 'bg-indigo-50 border-indigo-100 text-indigo-900'} shadow-lg`}>
          <div className="mb-2">
            {log.failed ? (
              <svg className="w-10 h-10 mx-auto text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            ) : (
              <svg className="w-10 h-10 mx-auto text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            )}
          </div>
          <h3 className="font-black uppercase tracking-widest text-xl mb-1">
            {log.failed ? 'Protocol Breached' : 'System Optimized'}
          </h3>
          <p className="text-xs font-bold opacity-60 uppercase tracking-tighter">Academic record sealed for {log.date}</p>
        </div>
      )}
    </div>
  );
};

export default Checklist;
