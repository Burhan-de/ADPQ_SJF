import { Process, SimulationResponse, ComparisonResponse } from '@/app/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function simulateADPQ(processes: Process[]): Promise<SimulationResponse> {
  const response = await fetch(`${API_BASE_URL}/simulate/adpq`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ processes }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to simulate ADPQ');
  }
  
  return response.json();
}

export async function simulateSJF(processes: Process[]): Promise<SimulationResponse> {
  const response = await fetch(`${API_BASE_URL}/simulate/sjf`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ processes }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to simulate SJF');
  }
  
  return response.json();
}

export async function compareAlgorithms(processes: Process[]): Promise<ComparisonResponse> {
  const response = await fetch(`${API_BASE_URL}/compare`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ processes }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to compare algorithms');
  }
  
  return response.json();
}

export async function generateOptimalProcesses(): Promise<{
  processes: Process[];
  adpq_waiting_time: number;
  sjf_waiting_time: number;
  adpq_turnaround_time: number;
  sjf_turnaround_time: number;
  waiting_time_improvement: number;
  turnaround_time_improvement: number;
  attempts: number;
  validation_passed: boolean;
  message: string;
}> {
  const response = await fetch(`${API_BASE_URL}/generate-optimal-processes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  
  if (!response.ok) {
    throw new Error('Failed to generate optimal processes');
  }
  
  return response.json();
}
