import { useState, useEffect, useRef, useCallback } from 'react';
import { TrafficDataPoint, SystemStatus, LogEntry } from '../types';

const MAX_POINTS = 30;

export const useTrafficSimulation = (
  isUnderAttack: boolean,
  mitigationEnabled: boolean,
  sensitivity: number // 0 to 1
) => {
  const [data, setData] = useState<TrafficDataPoint[]>([]);
  const [status, setStatus] = useState<SystemStatus>(SystemStatus.NORMAL);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [currentStats, setCurrentStats] = useState({
    totalPackets: 0,
    droppedPackets: 0,
    activeFlows: 124,
    latency: 24
  });

  const generateLog = useCallback((type: LogEntry['type'], message: string) => {
    setLogs(prev => [
      {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toLocaleTimeString(),
        type,
        message
      },
      ...prev.slice(0, 49) // Keep last 50 logs
    ]);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prevData => {
        const now = new Date();
        const timeLabel = now.toLocaleTimeString('en-US', { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });

        // Base traffic noise
        const baseLegitimate = 400 + Math.random() * 200;
        
        let malicious = 0;
        let dropped = 0;
        let latency = 20 + Math.random() * 10;

        // Attack Logic
        if (isUnderAttack) {
          malicious = 3000 + Math.random() * 1500; // High volumetric attack
          latency = 150 + Math.random() * 100; // Latency spikes under attack
          
          if (mitigationEnabled) {
            // Mitigation Logic
            // Dropped packets mirror malicious traffic based on sensitivity
            dropped = malicious * (0.9 + (sensitivity * 0.09)); 
            
            // Latency improves with mitigation
            latency = 40 + Math.random() * 20; 
          }
        } else {
          // Occasional background noise
          malicious = Math.random() > 0.9 ? Math.random() * 50 : 0;
        }

        const newPoint: TrafficDataPoint = {
          time: timeLabel,
          legitimateTraffic: Math.floor(baseLegitimate),
          maliciousTraffic: Math.floor(malicious),
          droppedPackets: Math.floor(dropped),
          latency: Math.floor(latency)
        };

        const newData = [...prevData, newPoint];
        if (newData.length > MAX_POINTS) newData.shift();
        
        // Update current stats
        setCurrentStats({
            totalPackets: Math.floor(baseLegitimate + malicious),
            droppedPackets: Math.floor(dropped),
            activeFlows: Math.floor(120 + (malicious / 100)),
            latency: Math.floor(latency)
        });

        // Determine Status
        if (isUnderAttack) {
            if (mitigationEnabled) {
                setStatus(SystemStatus.MITIGATING);
            } else {
                setStatus(SystemStatus.ATTACK_DETECTED);
            }
        } else {
            setStatus(SystemStatus.NORMAL);
        }

        return newData;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isUnderAttack, mitigationEnabled, sensitivity]);

  // Separate effect for log generation to avoid cluttering the main loop
  useEffect(() => {
    if (isUnderAttack && !mitigationEnabled) {
       const timer = setInterval(() => {
           generateLog('CRITICAL', `High volume traffic detected: ${Math.floor(Math.random() * 5000)} pps from multiple IPs.`);
       }, 2000);
       return () => clearInterval(timer);
    }
    
    if (isUnderAttack && mitigationEnabled) {
        const timer = setInterval(() => {
            const ip = `192.168.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`;
            generateLog('BPF', `XDP DROP: Source ${ip} matched signature SIG-FLOOD-0${Math.floor(Math.random()*9)}`);
        }, 800);
        return () => clearInterval(timer);
    }
  }, [isUnderAttack, mitigationEnabled, generateLog]);

  return { data, status, logs, currentStats };
};