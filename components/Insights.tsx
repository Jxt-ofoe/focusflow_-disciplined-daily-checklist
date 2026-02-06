
import React, { useEffect, useState } from 'react';
import { DailyLog } from '../types';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { getProductivityInsight } from '../services/geminiService';

interface InsightsProps {
  logs: DailyLog[];
}

const Insights: React.FC<InsightsProps> = ({ logs }) => {
  const [aiInsight, setAiInsight] = useState<string>('Analyzing academic trajectory...');
  const [loadingAi, setLoadingAi] = useState(false);

  const completedDays = logs.filter(l => l.isDayClosed && !l.failed).length;
  const totalDays = logs.length;
  const consistency = totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0;

  const chartData = logs.slice(-7).map(log => ({
    name: log.date.split('-').slice(2).join(''), // Just day
    value: log.tasks.filter(t => t.isCompleted).length,
    full: log.isDayClosed && !log.failed
  }));

  useEffect(() => {
    const fetchInsight = async () => {
      setLoadingAi(true);
      const insight = await getProductivityInsight(logs.slice(-5));
      setAiInsight(insight);
      setLoadingAi(false);
    };
    if (logs.length > 0) fetchInsight();
  }, [logs]);

  return (
    <div className="space-y-8 pb-10">
      <section className="animate-slide-up">
        <h2 className="text-lg font-black text-slate-800 mb-4 uppercase tracking-widest">Global Status</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl shadow-slate-200 overflow-hidden relative group">
            <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Consistency</p>
            <p className="text-3xl font-black tabular-nums">{consistency}%</p>
            <p className="text-[10px] text-indigo-400 mt-2 font-bold uppercase">Hard Protocol</p>
          </div>
          <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-xl shadow-indigo-100 overflow-hidden relative group">
            <div className="absolute -left-4 -top-4 w-20 h-20 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
            <p className="text-indigo-200 text-[10px] font-black uppercase tracking-widest mb-1">Total Cycles</p>
            <p className="text-3xl font-black tabular-nums">{totalDays}</p>
            <p className="text-[10px] text-indigo-200 mt-2 font-bold uppercase">Days Managed</p>
          </div>
        </div>
      </section>

      <section className="bg-white border border-slate-100 shadow-sm rounded-3xl p-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black shadow-inner">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h3 className="font-black text-sm text-slate-900 uppercase tracking-widest">Protocol Audit</h3>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-tighter">AI Trajectory Analysis</p>
          </div>
        </div>
        <div className="relative min-h-[60px] flex items-center">
          <p className={`text-sm leading-relaxed text-slate-600 font-medium italic transition-all duration-700 ${loadingAi ? 'opacity-20 blur-sm' : 'opacity-100 blur-0'}`}>
            "{aiInsight}"
          </p>
          {loadingAi && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-6 h-6 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
        </div>
      </section>

      <section className="animate-slide-up" style={{ animationDelay: '200ms' }}>
        <h2 className="text-lg font-black text-slate-800 mb-4 uppercase tracking-widest">Productivity Velocity</h2>
        <div className="h-[200px] w-full bg-white rounded-3xl border border-slate-50 shadow-inner pt-8 px-4 relative">
           <div className="absolute top-4 left-6 text-[10px] font-black text-slate-300 uppercase tracking-widest">Tasks completed per day</div>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontWeight: 900}} />
              <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', fontSize: '10px', fontWeight: 900, textTransform: 'uppercase'}} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]} animationDuration={1500}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.full ? '#4f46e5' : '#e2e8f0'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="bg-slate-900 rounded-3xl p-8 shadow-2xl shadow-slate-300 animate-slide-up" style={{ animationDelay: '300ms' }}>
        <h3 className="text-xs font-black text-indigo-400 uppercase tracking-[0.3em] mb-6 text-center">System Hardening</h3>
        <div className="space-y-4">
          {[
            { id: '01', text: 'Mandatory items are non-negotiable protocol requirements.' },
            { id: '02', text: 'Protocol breaches result in automatic carry-over penalties.' },
            { id: '03', text: 'All academic telemetry remains local to this terminal.' }
          ].map((rule, i) => (
            <div key={rule.id} className="flex gap-4 group">
              <span className="text-indigo-500 font-black text-xs tabular-nums group-hover:scale-125 transition-transform">{rule.id}</span>
              <p className="text-[11px] font-bold text-slate-400 leading-relaxed uppercase tracking-tighter group-hover:text-slate-200 transition-colors">
                {rule.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Insights;
