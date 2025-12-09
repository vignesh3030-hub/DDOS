import React from 'react';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { FileText, CheckCircle2, Activity } from 'lucide-react';
import { BenchmarkData } from '../types';

const latencyData: BenchmarkData[] = [
    { metric: 'Idle Latency', traditional: 25, proposed: 22, unit: 'ms' },
    { metric: 'Under 100k PPS', traditional: 150, proposed: 45, unit: 'ms' },
    { metric: 'Under 1M PPS', traditional: 850, proposed: 120, unit: 'ms' },
];

const throughputData: BenchmarkData[] = [
    { metric: 'Packet Processing', traditional: 0.8, proposed: 4.2, unit: 'Mpps' },
];

const falsePositiveData: BenchmarkData[] = [
    { metric: 'False Positive Rate', traditional: 5.2, proposed: 0.8, unit: '%' },
];

export const BenchmarkReport: React.FC = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header>
                <h2 className="text-2xl font-bold text-white mb-2">Comparative Benchmarking Report</h2>
                <p className="text-slate-400">Evaluating performance against traditional appliance-based solutions.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Mitigation Latency Chart */}
                <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-6">
                    <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                        <FileText size={18} className="text-cyber-accent" />
                        Mitigation Latency vs Packet Rate
                    </h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={latencyData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                                <XAxis type="number" stroke="#94a3b8" />
                                <YAxis dataKey="metric" type="category" stroke="#94a3b8" width={100} tick={{fontSize: 12}} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }}
                                    cursor={{fill: '#334155', opacity: 0.2}}
                                />
                                <Legend />
                                <Bar dataKey="traditional" name="Traditional Appliance" fill="#64748b" radius={[0, 4, 4, 0]} />
                                <Bar dataKey="proposed" name="Proposed ML Solution" fill="#0ea5e9" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Efficiency Stats */}
                <div className="space-y-6">
                    <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-6">
                         <h3 className="text-lg font-semibold mb-4">Throughput Efficiency (Mpps)</h3>
                         <div className="h-[150px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={throughputData} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                                    <XAxis type="number" stroke="#94a3b8" />
                                    <YAxis dataKey="metric" type="category" hide />
                                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
                                    <Legend />
                                    <Bar dataKey="traditional" name="Traditional" fill="#64748b" radius={[0, 4, 4, 0]} barSize={30} />
                                    <Bar dataKey="proposed" name="Proposed (eBPF/XDP)" fill="#22c55e" radius={[0, 4, 4, 0]} barSize={30} />
                                </BarChart>
                            </ResponsiveContainer>
                         </div>
                    </div>

                    <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-6">
                         <h3 className="text-lg font-semibold mb-4">Accuracy (False Positive Rate)</h3>
                         <div className="h-[150px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={falsePositiveData} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                                    <XAxis type="number" stroke="#94a3b8" unit="%" />
                                    <YAxis dataKey="metric" type="category" hide />
                                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
                                    <Legend />
                                    <Bar dataKey="traditional" name="Traditional" fill="#64748b" radius={[0, 4, 4, 0]} barSize={30} />
                                    <Bar dataKey="proposed" name="Proposed (ML Model)" fill="#f59e0b" radius={[0, 4, 4, 0]} barSize={30} />
                                </BarChart>
                            </ResponsiveContainer>
                         </div>
                    </div>
                </div>
            </div>

            <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-6 mt-8">
                <h3 className="text-lg font-semibold mb-4 text-white">Milestone Completion Status</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-start gap-3 p-4 bg-cyber-900 rounded-lg border border-cyber-700">
                        <CheckCircle2 className="text-cyber-success mt-1" size={20} />
                        <div>
                            <h4 className="font-bold text-slate-200">Phase 1</h4>
                            <p className="text-sm text-slate-400 mt-1">Implement baseline traffic anomaly detection.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 bg-cyber-900 rounded-lg border border-cyber-700">
                        <CheckCircle2 className="text-cyber-success mt-1" size={20} />
                        <div>
                            <h4 className="font-bold text-slate-200">Phase 2</h4>
                            <p className="text-sm text-slate-400 mt-1">Add ML based classification for attack vs. legitimate surges.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 bg-cyber-900 rounded-lg border border-cyber-700">
                        <div className="text-cyber-accent mt-1 animate-pulse">
                            <Activity size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-200">Phase 3</h4>
                            <p className="text-sm text-slate-400 mt-1">Deploy traffic shaping proxy and validate on large simulated floods.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};