'use client';

import { memo, useMemo } from 'react';
import { ComparisonResponse } from '../types';
import { Clock, Zap, Cpu, TrendingUp, Activity } from 'lucide-react';

interface SimulationResultsProps {
  comparisonResult: ComparisonResponse;
}

const SimulationResults = memo(function SimulationResults({ comparisonResult }: SimulationResultsProps) {
  // Memoize metrics calculation
  const metrics = useMemo(() => [
    {
      icon: Clock,
      label: 'Avg Waiting Time',
      adpq: comparisonResult.adpq.averageWaitingTime,
      sjf: comparisonResult.sjf.averageWaitingTime,
      unit: 'ms',
      improvement: comparisonResult.improvements.waitingTime
    },
    {
      icon: Zap,
      label: 'Avg Turnaround Time',
      adpq: comparisonResult.adpq.averageTurnaroundTime,
      sjf: comparisonResult.sjf.averageTurnaroundTime,
      unit: 'ms',
      improvement: comparisonResult.improvements.turnaroundTime
    },
    {
      icon: Activity,
      label: 'Avg Response Time',
      adpq: comparisonResult.adpq.averageResponseTime,
      sjf: comparisonResult.sjf.averageResponseTime,
      unit: 'ms',
      improvement: comparisonResult.improvements.responseTime
    },
    {
      icon: Cpu,
      label: 'CPU Utilization',
      adpq: comparisonResult.adpq.cpuUtilization,
      sjf: comparisonResult.sjf.cpuUtilization,
      unit: '%',
      improvement: comparisonResult.improvements.cpuUtilization
    },
    {
      icon: TrendingUp,
      label: 'Throughput',
      adpq: comparisonResult.adpq.throughput,
      sjf: comparisonResult.sjf.throughput,
      unit: 'proc/s',
      improvement: comparisonResult.improvements.throughput
    }
  ], [comparisonResult]);

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-center gradient-text mb-8">
        Performance Metrics Comparison
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const isPositive = metric.improvement > 0;
          
          return (
            <div
              key={index}
              className="glass-card p-6 rounded-2xl"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white">{metric.label}</h3>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-cyan-400 font-semibold">BeastAlgo:</span>
                  <span className="text-2xl font-bold text-white">
                    {metric.adpq} <span className="text-sm text-gray-400">{metric.unit}</span>
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-purple-400 font-semibold">SJF:</span>
                  <span className="text-2xl font-bold text-white">
                    {metric.sjf} <span className="text-sm text-gray-400">{metric.unit}</span>
                  </span>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <div className={`inline-flex items-center px-3 py-1 rounded-full ${
                    isPositive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                  }`}>
                    <span className="font-bold">
                      {isPositive ? '↑' : '↓'} {Math.abs(metric.improvement).toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Process Results Tables */}
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        {/* ADPQ Results */}
        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-2xl font-bold mb-4 text-cyan-400">BeastAlgo (ADPQ-SJF) Results</h3>
          <div className="overflow-x-auto">
            <table className="text-sm">
              <thead>
                <tr>
                  <th>Process</th>
                  <th>CT</th>
                  <th>WT</th>
                  <th>TAT</th>
                  <th>RT</th>
                </tr>
              </thead>
              <tbody>
                {comparisonResult.adpq.processes.map((process) => (
                  <tr key={process.id}>
                    <td className="font-bold text-cyan-400">{process.id}</td>
                    <td>{process.completionTime}</td>
                    <td>{process.waitingTime}</td>
                    <td>{process.turnaroundTime}</td>
                    <td>{process.responseTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SJF Results */}
        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-2xl font-bold mb-4 text-purple-400">Traditional SJF Results</h3>
          <div className="overflow-x-auto">
            <table className="text-sm">
              <thead>
                <tr>
                  <th>Process</th>
                  <th>CT</th>
                  <th>WT</th>
                  <th>TAT</th>
                  <th>RT</th>
                </tr>
              </thead>
              <tbody>
                {comparisonResult.sjf.processes.map((process) => (
                  <tr key={process.id}>
                    <td className="font-bold text-purple-400">{process.id}</td>
                    <td>{process.completionTime}</td>
                    <td>{process.waitingTime}</td>
                    <td>{process.turnaroundTime}</td>
                    <td>{process.responseTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="text-center text-sm text-gray-400 mt-4">
        <p>CT: Completion Time • WT: Waiting Time • TAT: Turnaround Time • RT: Response Time</p>
      </div>
    </div>
  );
});

export default SimulationResults;
