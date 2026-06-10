export interface Process {
  id: string;
  arrivalTime: number;
  burstTime: number;
  priority: number;
}

export interface ProcessResult extends Process {
  completionTime: number;
  waitingTime: number;
  turnaroundTime: number;
  responseTime: number;
}

export interface GanttItem {
  processId: string;
  start: number;
  end: number;
}

export interface SimulationResponse {
  processes: ProcessResult[];
  ganttChart: GanttItem[];
  averageWaitingTime: number;
  averageTurnaroundTime: number;
  averageResponseTime: number;
  throughput: number;
  cpuUtilization: number;
}

export interface ComparisonResponse {
  adpq: SimulationResponse;
  sjf: SimulationResponse;
  improvements: {
    waitingTime: number;
    turnaroundTime: number;
    responseTime: number;
    throughput: number;
    cpuUtilization: number;
  };
}

export interface TeamMember {
  name: string;
  registration: string;
  role: string;
  photo?: string;
}
