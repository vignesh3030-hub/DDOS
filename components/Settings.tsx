import React from 'react';
import { SystemPhase } from '../types';
import { Sliders, Cpu, Network } from 'lucide-react';

interface SettingsProps {
    currentPhase: SystemPhase;
    setPhase: (phase: SystemPhase) => void;
    sensitivity: number;
    setSensitivity: (val: number) => void;
}

export const Settings: React.FC<SettingsProps> = ({ 
    currentPhase, setPhase, sensitivity, setSensitivity 
}) => {
    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header>
                <h2 className="text-2xl font-bold text-white mb-2">System Configuration</h2>
                <p className="text-slate-400">Adjust the operational parameters and simulation milestones.</p>
            </header>

            {/* Phase Selector */}
            <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Cpu size={20} className="text-cyber-accent" />
                    Development Phase (Milestones)
                </h3>
                <div className="space-y-4">
                    {Object.values(SystemPhase).map((phase) => (
                        <label key={phase} className={`
                            flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-all
                            ${currentPhase === phase 
                                ? 'bg-cyber-accent/10 border-cyber-accent ring-1 ring-cyber-accent' 
                                : 'bg-cyber-900 border-cyber-700 hover:border-slate-500'}
                        `}>
                            <input 
                                type="radio" 
                                name="phase" 
                                className="w-4 h-4 text-cyber-accent focus:ring-cyber-accent bg-cyber-900 border-slate-600"
                                checked={currentPhase === phase}
                                onChange={() => setPhase(phase)}
                            />
                            <div>
                                <span className="font-bold block text-slate-200">{phase}</span>
                                <span className="text-sm text-slate-400">
                                    {phase.includes("Phase 1") && "Enables basic monitoring."}
                                    {phase.includes("Phase 2") && "Enables ML detection logic."}
                                    {phase.includes("Phase 3") && "Enables active BPF traffic shaping."}
                                </span>
                            </div>
                        </label>
                    ))}
                </div>
            </div>

            {/* Model Tuning */}
            <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Sliders size={20} className="text-cyber-accent" />
                    ML Model Hyperparameters
                </h3>
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="text-sm font-medium text-slate-300">Detection Sensitivity Threshold</label>
                            <span className="text-sm font-mono text-cyber-accent">{sensitivity.toFixed(2)}</span>
                        </div>
                        <input 
                            type="range" 
                            min="0" 
                            max="1" 
                            step="0.05"
                            value={sensitivity}
                            onChange={(e) => setSensitivity(parseFloat(e.target.value))}
                            className="w-full h-2 bg-cyber-900 rounded-lg appearance-none cursor-pointer accent-cyber-accent"
                        />
                        <p className="text-xs text-slate-500 mt-2">
                            Higher sensitivity catches more attacks but increases false positives.
                        </p>
                    </div>

                    <div className="p-4 bg-cyber-900 rounded-lg border border-cyber-700">
                        <div className="flex items-start gap-3">
                             <Network className="text-slate-400 mt-1" size={18} />
                             <div>
                                 <h4 className="text-sm font-bold text-slate-300">Model Architecture</h4>
                                 <p className="text-xs text-slate-500 mt-1">Lightweight Random Forest (Quantized) running on edge nodes for sub-millisecond inference.</p>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};