export enum SystemPhase {
  PHASE_1 = "Phase 1: Baseline Anomaly Detection",
  PHASE_2 = "Phase 2: ML Classification",
  PHASE_3 = "Phase 3: Active Traffic Shaping",
}

export enum SystemStatus {
  NORMAL = "NORMAL",
  WARNING = "WARNING",
  ATTACK_DETECTED = "ATTACK DETECTED",
  MITIGATING = "MITIGATING",
}

export interface TrafficDataPoint {
  time: string;
  legitimateTraffic: number;
  maliciousTraffic: number;
  droppedPackets: number;
  latency: number;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  type: 'INFO' | 'WARN' | 'CRITICAL' | 'BPF';
  message: string;
}

export interface BenchmarkData {
  metric: string;
  traditional: number;
  proposed: number;
  unit: string;
}