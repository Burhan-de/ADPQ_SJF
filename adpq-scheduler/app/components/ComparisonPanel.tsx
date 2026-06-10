'use client';

import { ComparisonResponse } from '../types';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

interface ComparisonPanelProps {
  comparisonResult: ComparisonResponse;
}

export default function ComparisonPanel({ comparisonResult }: ComparisonPanelProps) {
  const barChartData = [
    {
      metric: 'Waiting Time',
      ADPQ: comparisonResult.adpq.averageWaitingTime,
      SJF: comparisonResult.sjf.averageWaitingTime
    },
    {
      metric: 'Turnaround Time',
      ADPQ: comparisonResult.adpq.averageTurnaroundTime,
      SJF: comparisonResult.sjf.averageTurnaroundTime
    },
    {
      metric: 'Response Time',
      ADPQ: comparisonResult.adpq.averageResponseTime,
      SJF: comparisonResult.sjf.averageResponseTime
    }
  ];

  const radarChartData = [
    {
      metric: 'CPU Util',
      ADPQ: comparisonResult.adpq.cpuUtilization,
      SJF: comparisonResult.sjf.cpuUtilization,
      fullMark: 100
    },
    {
      metric: 'Throughput',
      ADPQ: comparisonResult.adpq.throughput * 20,
      SJF: comparisonResult.sjf.throughput * 20,
      fullMark: 100
    },
    {
      metric: 'Efficiency',
      ADPQ: 100 - (comparisonResult.adpq.averageWaitingTime / comparisonResult.adpq.averageTurnaroundTime * 100),
      SJF: 100 - (comparisonResult.sjf.averageWaitingTime / comparisonResult.sjf.averageTurnaroundTime * 100),
      fullMark: 100
    }
  ];

  const improvements = [
    { label: 'Waiting Time', value: comparisonResult.improvements.waitingTime },
    { label: 'Turnaround Time', value: comparisonResult.improvements.turnaroundTime },
    { label: 'Response Time', value: comparisonResult.improvements.responseTime },
    { label: 'Throughput', value: comparisonResult.improvements.throughput },
    { label: 'CPU Utilization', value: comparisonResult.improvements.cpuUtilization }
  ];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="text-4xl font-bold gradient-text mb-4">
          Algorithm Comparison
        </h2>
        <p className="text-xl text-gray-400">
          Visual analysis of BeastAlgo (ADPQ-SJF) vs Traditional SJF
        </p>
      </motion.div>

      {/* Performance Improvements */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="glass-card p-8 rounded-2xl"
      >
        <h3 className="text-2xl font-bold text-white mb-6 text-center">
          Performance Improvements (BeastAlgo vs SJF)
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
          {improvements.map((item, index) => {
            const isPositive = item.value > 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-white/5 to-white/10 p-6 rounded-xl text-center border border-white/10"
              >
                <div className="text-gray-400 text-sm mb-2">{item.label}</div>
                <div className={`text-4xl font-bold ${
                  isPositive ? 'text-green-400' : 'text-red-400'
                }`}>
                  {isPositive ? '+' : ''}{item.value.toFixed(1)}%
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  {isPositive ? 'Better' : 'Needs work'}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-card p-6 rounded-2xl"
        >
          <h3 className="text-xl font-bold text-white mb-6">Time Metrics Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="metric" 
                stroke="#e0e0e0"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#e0e0e0"
                style={{ fontSize: '12px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 52, 96, 0.9)',
                  border: '1px solid rgba(0, 212, 255, 0.3)',
                  borderRadius: '8px',
                  color: '#e0e0e0'
                }}
              />
              <Legend />
              <Bar dataKey="ADPQ" fill="#00d4ff" radius={[8, 8, 0, 0]} />
              <Bar dataKey="SJF" fill="#b700ff" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Radar Chart */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-card p-6 rounded-2xl"
        >
          <h3 className="text-xl font-bold text-white mb-6">Performance Profile</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarChartData}>
              <PolarGrid stroke="rgba(255,255,255,0.2)" />
              <PolarAngleAxis 
                dataKey="metric" 
                stroke="#e0e0e0"
                style={{ fontSize: '12px' }}
              />
              <PolarRadiusAxis 
                angle={90} 
                domain={[0, 100]}
                stroke="#e0e0e0"
              />
              <Radar
                name="ADPQ"
                dataKey="ADPQ"
                stroke="#00d4ff"
                fill="#00d4ff"
                fillOpacity={0.5}
              />
              <Radar
                name="SJF"
                dataKey="SJF"
                stroke="#b700ff"
                fill="#b700ff"
                fillOpacity={0.5}
              />
              <Legend />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 52, 96, 0.9)',
                  border: '1px solid rgba(0, 212, 255, 0.3)',
                  borderRadius: '8px',
                  color: '#e0e0e0'
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="glass-card p-8 rounded-2xl text-center"
      >
        <h3 className="text-2xl font-bold gradient-text mb-4">
          Summary
        </h3>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
          {comparisonResult.improvements.waitingTime > 0 ? (
            <>
              BeastAlgo (ADPQ-SJF) demonstrates superior performance with{' '}
              <span className="text-cyan-400 font-bold">
                {comparisonResult.improvements.waitingTime.toFixed(1)}% reduction
              </span>{' '}
              in average waiting time and{' '}
              <span className="text-cyan-400 font-bold">
                {comparisonResult.improvements.turnaroundTime.toFixed(1)}% improvement
              </span>{' '}
              in turnaround time through its adaptive quantum and aging-based priority mechanisms.
            </>
          ) : (
            <>
              Both algorithms show comparable performance in this scenario. Try processes with 
              varied arrival times and burst patterns to see BeastAlgo&apos;s adaptive advantages.
            </>
          )}
        </p>
      </motion.div>
    </div>
  );
}
