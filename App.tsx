import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { BenchmarkReport } from './components/BenchmarkReport';
import { Settings } from './components/Settings';
import { useTrafficSimulation } from './hooks/useTrafficSimulation';
import { SystemPhase } from './types';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [phase, setPhase] = useState<SystemPhase>(SystemPhase.PHASE_3);
  const [isUnderAttack, setIsUnderAttack] = useState(false);
  const [mitigationEnabled, setMitigationEnabled] = useState(false);
  const [sensitivity, setSensitivity] = useState(0.75);

  const { data, status, logs, currentStats } = useTrafficSimulation(
    isUnderAttack,
    mitigationEnabled,
    sensitivity
  );

  const handleToggleAttack = () => {
    setIsUnderAttack(prev => !prev);
  };

  const handleToggleMitigation = () => {
    // Cannot enable mitigation in Phase 1
    if (phase === SystemPhase.PHASE_1) return;
    setMitigationEnabled(prev => !prev);
  };

  const handlePhaseChange = (newPhase: SystemPhase) => {
    setPhase(newPhase);
    // Reset mitigation if downgrading to Phase 1
    if (newPhase === SystemPhase.PHASE_1) {
        setMitigationEnabled(false);
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'dashboard' && (
        <Dashboard 
            data={data}
            status={status}
            logs={logs}
            currentStats={currentStats}
            isUnderAttack={isUnderAttack}
            mitigationEnabled={mitigationEnabled}
            phase={phase}
            toggleAttack={handleToggleAttack}
            toggleMitigation={handleToggleMitigation}
        />
      )}
      {activeTab === 'benchmark' && <BenchmarkReport />}
      {activeTab === 'settings' && (
        <Settings 
            currentPhase={phase} 
            setPhase={handlePhaseChange}
            sensitivity={sensitivity}
            setSensitivity={setSensitivity}
        />
      )}
    </Layout>
  );
}

export default App;