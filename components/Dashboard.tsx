import React, { useRef, useEffect } from 'react';
import { 
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
    AlertTriangle, Shield, ShieldAlert, Zap, Server, Activity, Terminal, Play, Square 
} from 'lucide-react';
import { SystemPhase, SystemStatus, TrafficDataPoint, LogEntry } from '../types';

interface DashboardProps {
    data: TrafficDataPoint[];
    status: SystemStatus;
    logs: LogEntry[];
    currentStats: {
        totalPackets: number;
        droppedPackets: number;
        activeFlows: number;
        latency: number;
    };
    isUnderAttack: boolean;
    mitigationEnabled: boolean;
    phase: SystemPhase;
    toggleAttack: () => void;
    toggleMitigation: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
    data,
    status,
    logs,
    currentStats,
    isUnderAttack,
    mitigationEnabled,
    phase,
    toggleAttack,
    toggleMitigation
}) => {
    const logsEndRef = useRef<HTMLDivElement>(null);

    // Scroll to new logs if needed, though usually we want to see the latest at top
    // Here we are rendering logs new-to-old, so top is latest.

    const getStatusColor = (s: SystemStatus) => {
        switch (s) {
            case SystemStatus.NORMAL: return 'text-cyber-success border-cyber-success/30 bg-cyber-success/10';
            case SystemStatus.WARNING: return 'text-cyber-warning border-cyber-warning/30 bg-cyber-warning/10';
            case SystemStatus.ATTACK_DETECTED: return 'text-cyber-danger border-cyber-danger/30 bg-cyber-danger/10 animate-pulse';
            case SystemStatus.MITIGATING: return 'text-cyber-accent border-cyber-accent/30 bg-cyber-accent/10';
        }
    };

    const getLogColor = (type: LogEntry['type']) => {
        switch (type) {
            case 'INFO': return 'text-slate-400';
            case 'WARN': return 'text-cyber-warning';
            case 'CRITICAL': return 'text-cyber-danger';
            case 'BPF': return 'text-cyber-accent';
        }
    };

    return (
        <div className="flex flex-col gap-6 h-full">
            {/* Header / Status Bar */}
            <header className="flex items-center justify-between mb-2">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-1">Real-Time Mitigation Engine</h2>
                    <p className="text-sm text-slate-400 font-mono">{phase}</p>
                </div>
                <div className={`px-6 py-2 rounded-full border flex items-center gap-3 ${getStatusColor(status)}`}>
                    {status === SystemStatus.NORMAL && <Shield size={20} />}
                    {status === SystemStatus.WARNING && <AlertTriangle size={20} />}
                    {status === SystemStatus.ATTACK_DETECTED && <ShieldAlert size={20} />}
                    {status === SystemStatus.MITIGATING && <Zap size={20} />}
                    <span className="font-bold tracking-wider">{status}</span>
                </div>
            </header>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-cyber-800/50 backdrop-blur border border-cyber-700 p-4 rounded-xl flex items-center gap-4">
                    <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400">
                        <Activity size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-400">Total PPS</p>
                        <p className="text-2xl font-mono font-bold">{currentStats.totalPackets.toLocaleString()}</p>
                    </div>
                </div>
                <div className="bg-cyber-800/50 backdrop-blur border border-cyber-700 p-4 rounded-xl flex items-center gap-4">
                    <div className="p-3 bg-red-500/20 rounded-lg text-red-400">
                        <ShieldAlert size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-400">Dropped PPS</p>
                        <p className="text-2xl font-mono font-bold">{currentStats.droppedPackets.toLocaleString()}</p>
                    </div>
                </div>
                <div className="bg-cyber-800/50 backdrop-blur border border-cyber-700 p-4 rounded-xl flex items-center gap-4">
                    <div className="p-3 bg-green-500/20 rounded-lg text-green-400">
                        <Server size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-400">Active Flows</p>
                        <p className="text-2xl font-mono font-bold">{currentStats.activeFlows.toLocaleString()}</p>
                    </div>
                </div>
                <div className="bg-cyber-800/50 backdrop-blur border border-cyber-700 p-4 rounded-xl flex items-center gap-4">
                    <div className="p-3 bg-yellow-500/20 rounded-lg text-yellow-400">
                        <Zap size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-400">Latency</p>
                        <p className="text-2xl font-mono font-bold">{currentStats.latency} ms</p>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
                
                {/* Traffic Chart */}
                <div className="lg:col-span-2 bg-cyber-800 border border-cyber-700 rounded-xl p-4 flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <Activity size={18} className="text-cyber-accent" />
                            Traffic Volume Analysis
                        </h3>
                        <div className="flex gap-4 text-xs">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                                <span className="text-slate-300">Legitimate</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                                <span className="text-slate-300">Malicious</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                                <span className="text-slate-300">Mitigated</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 w-full min-h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorMalicious" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                                    </linearGradient>
                                    <linearGradient id="colorLegit" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickMargin={10} />
                                <YAxis stroke="#94a3b8" fontSize={12} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }}
                                    itemStyle={{ color: '#f8fafc' }}
                                />
                                <Area 
                                    type="monotone" 
                                    dataKey="maliciousTraffic" 
                                    stackId="1" 
                                    stroke="#ef4444" 
                                    fill="url(#colorMalicious)" 
                                    animationDuration={300}
                                />
                                <Area 
                                    type="monotone" 
                                    dataKey="legitimateTraffic" 
                                    stackId="2" 
                                    stroke="#22c55e" 
                                    fill="url(#colorLegit)" 
                                    animationDuration={300}
                                />
                                {mitigationEnabled && (
                                     <Area 
                                     type="monotone" 
                                     dataKey="droppedPackets" 
                                     stackId="3" 
                                     stroke="#0ea5e9" 
                                     fill="none" 
                                     strokeDasharray="5 5"
                                     strokeWidth={2}
                                     animationDuration={300}
                                 />
                                )}
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Controls & Logs Column */}
                <div className="flex flex-col gap-6">
                    {/* Simulator Controls */}
                    <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-4">
                        <h3 className="text-lg font-semibold mb-4">Simulation Controls</h3>
                        <div className="space-y-4">
                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-slate-400 uppercase font-bold tracking-wider">Attack Simulation</label>
                                <button
                                    onClick={toggleAttack}
                                    className={`w-full py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-bold transition-all ${
                                        isUnderAttack 
                                        ? 'bg-red-500/10 text-red-500 border border-red-500 hover:bg-red-500/20' 
                                        : 'bg-cyber-700 text-slate-300 hover:bg-cyber-600'
                                    }`}
                                >
                                    {isUnderAttack ? <Square size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                                    {isUnderAttack ? 'STOP FLOOD ATTACK' : 'INITIATE FLOOD SIMULATION'}
                                </button>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-slate-400 uppercase font-bold tracking-wider">Defense System</label>
                                <button
                                    onClick={toggleMitigation}
                                    disabled={phase === SystemPhase.PHASE_1}
                                    className={`w-full py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-bold transition-all ${
                                        phase === SystemPhase.PHASE_1 
                                        ? 'opacity-50 cursor-not-allowed bg-cyber-700 text-slate-500' 
                                        : mitigationEnabled
                                            ? 'bg-cyber-accent text-cyber-900 hover:bg-sky-400'
                                            : 'bg-cyber-700 text-slate-300 hover:bg-cyber-600'
                                    }`}
                                >
                                    <Shield size={18} />
                                    {mitigationEnabled ? 'AUTO-MITIGATION ACTIVE' : 'ENABLE AUTO-MITIGATION'}
                                </button>
                                {phase === SystemPhase.PHASE_1 && (
                                    <p className="text-[10px] text-yellow-500 text-center">Update to Phase 2+ to enable mitigation</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Console Log */}
                    <div className="bg-cyber-900 border border-cyber-700 rounded-xl p-0 flex flex-col flex-1 overflow-hidden">
                        <div className="px-4 py-2 border-b border-cyber-700 bg-cyber-800/50 flex items-center gap-2">
                            <Terminal size={14} className="text-slate-400" />
                            <span className="text-xs font-mono text-slate-300">System Logs & BPF Filters</span>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-xs">
                            {logs.length === 0 && <span className="text-slate-600">No events logged...</span>}
                            {logs.map((log) => (
                                <div key={log.id} className="flex gap-3">
                                    <span className="text-slate-500 shrink-0">{log.timestamp}</span>
                                    <span className={`${getLogColor(log.type)}`}>
                                        [{log.type}]
                                    </span>
                                    <span className="text-slate-300">{log.message}</span>
                                </div>
                            ))}
                            <div ref={logsEndRef} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};