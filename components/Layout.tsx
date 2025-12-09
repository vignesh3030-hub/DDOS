import React, { ReactNode } from 'react';
import { ShieldCheck, BarChart3, Settings, Activity } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  return (
    <div className="flex h-screen bg-cyber-900 text-slate-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-cyber-800 border-r border-cyber-700 flex flex-col">
        <div className="p-6 border-b border-cyber-700">
          <div className="flex items-center gap-3 text-cyber-accent">
            <ShieldCheck size={32} />
            <h1 className="text-xl font-bold tracking-tight">DDoSGuard AI</h1>
          </div>
          <p className="text-xs text-slate-400 mt-2">Systems & Software Security</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => onTabChange('dashboard')}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'dashboard'
                ? 'bg-cyber-accent/10 text-cyber-accent border border-cyber-accent/20'
                : 'text-slate-400 hover:bg-cyber-700 hover:text-slate-200'
            }`}
          >
            <Activity size={20} />
            <span className="font-medium">Live Dashboard</span>
          </button>

          <button
            onClick={() => onTabChange('benchmark')}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'benchmark'
                ? 'bg-cyber-accent/10 text-cyber-accent border border-cyber-accent/20'
                : 'text-slate-400 hover:bg-cyber-700 hover:text-slate-200'
            }`}
          >
            <BarChart3 size={20} />
            <span className="font-medium">Benchmarks</span>
          </button>

          <button
            onClick={() => onTabChange('settings')}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'settings'
                ? 'bg-cyber-accent/10 text-cyber-accent border border-cyber-accent/20'
                : 'text-slate-400 hover:bg-cyber-700 hover:text-slate-200'
            }`}
          >
            <Settings size={20} />
            <span className="font-medium">Configuration</span>
          </button>
        </nav>

        <div className="p-4 border-t border-cyber-700">
          <div className="bg-cyber-900 rounded p-3 text-xs text-slate-500 font-mono">
            <div>Build: v1.0.4-alpha</div>
            <div>Cluster: SysSec</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-cyber-900 relative">
         {/* Background Grid Effect */}
         <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
              style={{ 
                  backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
              }}>
         </div>
         <div className="relative z-10 p-8 h-full">
            {children}
         </div>
      </main>
    </div>
  );
};