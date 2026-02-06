
import React, { useState, useEffect } from 'react';
import { DailyLog, AppTab, Task } from './types';
import { getTodayDate, generateDailyTasks } from './utils';
import Layout from './components/Layout';
import Checklist from './components/Checklist';
import Insights from './components/Insights';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('today');
  const [logs, setLogs] = useState<DailyLog[]>([]);

  // Load and check for day transitions
  useEffect(() => {
    const saved = localStorage.getItem('uni_flow_logs');
    let loadedLogs: DailyLog[] = [];
    if (saved) {
      try {
        loadedLogs = JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse logs", e);
      }
    }

    const today = getTodayDate();
    const existingToday = loadedLogs.find(l => l.date === today);

    if (!existingToday) {
      // Find the last log to see if it was completed
      const lastLog = loadedLogs.length > 0 ? loadedLogs[loadedLogs.length - 1] : null;
      let carryOverTasks: Task[] = [];

      if (lastLog && !lastLog.isDayClosed) {
        // Carry over unfinished mandatory tasks
        carryOverTasks = lastLog.tasks
          .filter(t => t.type === 'mandatory' && !t.isCompleted)
          .map(t => ({ ...t, id: crypto.randomUUID(), isCarryOver: true }));
      }

      const newDay: DailyLog = {
        date: today,
        tasks: [...carryOverTasks, ...generateDailyTasks()],
        isDayClosed: false,
      };
      
      const newLogs = [...loadedLogs, newDay];
      setLogs(newLogs);
      localStorage.setItem('uni_flow_logs', JSON.stringify(newLogs));
    } else {
      setLogs(loadedLogs);
    }
  }, []);

  useEffect(() => {
    if (logs.length > 0) {
      localStorage.setItem('uni_flow_logs', JSON.stringify(logs));
    }
  }, [logs]);

  const currentLog = logs.find(l => l.date === getTodayDate()) || logs[logs.length - 1];

  const handleToggleTask = (id: string) => {
    if (!currentLog || currentLog.isDayClosed) return;

    setLogs(prev => prev.map(log => {
      if (log.date === currentLog.date) {
        return {
          ...log,
          tasks: log.tasks.map(t => 
            t.id === id ? { ...t, isCompleted: !t.isCompleted, completedAt: new Date().toISOString() } : t
          )
        };
      }
      return log;
    }));
  };

  const handleCloseDay = (failed: boolean = false) => {
    setLogs(prev => prev.map(log => {
      if (log.date === currentLog.date) {
        return { ...log, isDayClosed: true, failed };
      }
      return log;
    }));
  };

  if (!currentLog) return <div className="p-10 text-center">Initializing Academic System...</div>;

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'today' && (
        <Checklist 
          log={currentLog} 
          allLogs={logs}
          onToggleTask={handleToggleTask}
          onCloseDay={handleCloseDay}
        />
      )}
      {activeTab === 'stats' && (
        <Insights logs={logs} />
      )}
    </Layout>
  );
};

export default App;
