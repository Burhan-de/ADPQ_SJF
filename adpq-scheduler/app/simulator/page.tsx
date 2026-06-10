'use client';

import { useState, useCallback, useMemo, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Process, SimulationResponse, ComparisonResponse } from '../types';
import { compareAlgorithms, generateOptimalProcesses } from '../lib/api';
import ProcessInput from '../components/ProcessInput';
import ProcessTable from '../components/ProcessTable';
import { Play, Download, FileText, RefreshCw } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';
import jsPDF from 'jspdf';

// Lazy load heavy components for better performance
const LightweightParticles = lazy(() => import('../components/LightweightParticles'));
const SimulationResults = lazy(() => import('../components/SimulationResults'));
const GanttChart = lazy(() => import('../components/GanttChart'));
const ComparisonPanel = lazy(() => import('../components/ComparisonPanel'));

// Loading fallback component
const ComponentLoader = () => (
  <div className="flex items-center justify-center py-12">
    <div className="loading-spinner w-8 h-8" />
  </div>
);

export default function SimulatorPage() {
  const [processes, setProcesses] = useState<Process[]>([]);
  const [comparisonResult, setComparisonResult] = useState<ComparisonResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // Memoized callbacks to prevent re-renders
  const handleAddProcess = useCallback((process: Process) => {
    setProcesses(prev => [...prev, process]);
    toast.success('Process added successfully!');
  }, []);

  const handleDeleteProcess = useCallback((id: string) => {
    setProcesses(prev => prev.filter(p => p.id !== id));
    toast.success('Process removed');
  }, []);

  const handleEditProcess = useCallback((id: string, updatedProcess: Process) => {
    setProcesses(prev => prev.map(p => p.id === id ? updatedProcess : p));
    toast.success('Process updated');
  }, []);

  const handleGenerateRandom = useCallback(async () => {
    setIsLoading(true);
    
    try {
      const result = await generateOptimalProcesses();
      
      if (!result.validation_passed) {
        toast.error('Failed to generate valid dataset. Please try again.');
        return;
      }
      
      setProcesses(result.processes.map(p => ({
        id: p.id,
        arrivalTime: p.arrivalTime,
        burstTime: p.burstTime,
        priority: p.priority
      })));
      
      toast.success(
        `✓ Generated optimal dataset in ${result.attempts} attempt${result.attempts > 1 ? 's' : ''}!\n` +
        `WT: ${result.waiting_time_improvement.toFixed(1)}% better | ` +
        `TAT: ${result.turnaround_time_improvement.toFixed(1)}% better\n` +
        `(ADPQ: ${result.adpq_waiting_time}ms vs SJF: ${result.sjf_waiting_time}ms)`,
        { duration: 5000 }
      );
    } catch (error) {
      console.error('Generation error:', error);
      toast.error('Failed to generate optimal processes. Make sure backend is running.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleClearAll = useCallback(() => {
    setProcesses([]);
    setComparisonResult(null);
    setShowResults(false);
    toast.success('All data cleared');
  }, []);

  const handleRunSimulation = useCallback(async () => {
    if (processes.length === 0) {
      toast.error('Please add at least one process');
      return;
    }

    setIsLoading(true);
    setShowResults(false);

    try {
      const result = await compareAlgorithms(processes);
      setComparisonResult(result);
      setShowResults(true);
      toast.success('Simulation completed successfully!');
    } catch (error) {
      console.error('Simulation error:', error);
      toast.error('Failed to run simulation. Make sure the backend server is running.');
    } finally {
      setIsLoading(false);
    }
  }, [processes]);

  const handleDownloadPDF = useCallback(async () => {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    
    pdf.setFontSize(20);
    pdf.setTextColor(0, 212, 255);
    pdf.text('ADPQ Scheduler - Simulation Report', pageWidth / 2, 20, { align: 'center' });
    
    pdf.setFontSize(10);
    pdf.setTextColor(100, 100, 100);
    pdf.text(new Date().toLocaleString(), pageWidth / 2, 28, { align: 'center' });
    
    let yPos = 40;
    
    pdf.setFontSize(14);
    pdf.setTextColor(0, 0, 0);
    pdf.text('Input Processes', 15, yPos);
    yPos += 10;
    
    pdf.setFontSize(10);
    processes.forEach((p) => {
      pdf.text(
        `${p.id}: AT=${p.arrivalTime}, BT=${p.burstTime}, P=${p.priority}`,
        20,
        yPos
      );
      yPos += 6;
    });
    
    if (comparisonResult) {
      yPos += 5;
      
      pdf.setFontSize(14);
      pdf.text('ADPQ Results', 15, yPos);
      yPos += 8;
      
      pdf.setFontSize(10);
      pdf.text(`Avg Waiting Time: ${comparisonResult.adpq.averageWaitingTime} ms`, 20, yPos);
      yPos += 6;
      pdf.text(`Avg Turnaround Time: ${comparisonResult.adpq.averageTurnaroundTime} ms`, 20, yPos);
      yPos += 6;
      pdf.text(`CPU Utilization: ${comparisonResult.adpq.cpuUtilization}%`, 20, yPos);
      yPos += 6;
      pdf.text(`Throughput: ${comparisonResult.adpq.throughput} proc/s`, 20, yPos);
      yPos += 10;
      
      pdf.setFontSize(14);
      pdf.text('SJF Results', 15, yPos);
      yPos += 8;
      
      pdf.setFontSize(10);
      pdf.text(`Avg Waiting Time: ${comparisonResult.sjf.averageWaitingTime} ms`, 20, yPos);
      yPos += 6;
      pdf.text(`Avg Turnaround Time: ${comparisonResult.sjf.averageTurnaroundTime} ms`, 20, yPos);
      yPos += 6;
      pdf.text(`CPU Utilization: ${comparisonResult.sjf.cpuUtilization}%`, 20, yPos);
      yPos += 6;
      pdf.text(`Throughput: ${comparisonResult.sjf.throughput} proc/s`, 20, yPos);
      yPos += 10;
      
      pdf.setFontSize(14);
      pdf.setTextColor(0, 200, 0);
      pdf.text('Performance Improvements', 15, yPos);
      yPos += 8;
      
      pdf.setFontSize(10);
      pdf.setTextColor(0, 0, 0);
      pdf.text(`Waiting Time: ${comparisonResult.improvements.waitingTime}%`, 20, yPos);
      yPos += 6;
      pdf.text(`Turnaround Time: ${comparisonResult.improvements.turnaroundTime}%`, 20, yPos);
      yPos += 6;
      pdf.text(`Response Time: ${comparisonResult.improvements.responseTime}%`, 20, yPos);
    }
    
    pdf.save('adpq-simulation-report.pdf');
    toast.success('PDF report downloaded!');
  }, [processes, comparisonResult]);

  const handleExportCSV = useCallback(() => {
    if (!comparisonResult) return;
    
    let csv = 'Algorithm,Process,Arrival Time,Burst Time,Priority,Completion Time,Waiting Time,Turnaround Time,Response Time\n';
    
    comparisonResult.adpq.processes.forEach(p => {
      csv += `ADPQ,${p.id},${p.arrivalTime},${p.burstTime},${p.priority},${p.completionTime},${p.waitingTime},${p.turnaroundTime},${p.responseTime}\n`;
    });
    
    comparisonResult.sjf.processes.forEach(p => {
      csv += `SJF,${p.id},${p.arrivalTime},${p.burstTime},${p.priority},${p.completionTime},${p.waitingTime},${p.turnaroundTime},${p.responseTime}\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'adpq-results.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('CSV exported successfully!');
  }, [comparisonResult]);

  // Memoize process count to avoid recalculation
  const processCount = useMemo(() => processes.length, [processes.length]);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <Toaster position="top-right" />
      
      {/* Lazy load particles for better performance */}
      <Suspense fallback={null}>
        <LightweightParticles />
      </Suspense>
      
      <div className="max-w-7xl mx-auto">
        {/* Header - Reduced animation duration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">
            BeastAlgo CPU Scheduler
          </h1>
          <p className="text-xl text-gray-400">
            Compare ADPQ-SJF and traditional SJF algorithms in real-time
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Left Panel - Input Form */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="glass-card p-6 rounded-2xl sticky top-24">
              <h2 className="text-2xl font-bold mb-6 text-white flex items-center">
                <Play className="w-6 h-6 mr-2 text-cyan-400" />
                Process Input
              </h2>
              
              <ProcessInput onAddProcess={handleAddProcess} />
              
              <div className="mt-6 space-y-3">
                <button
                  onClick={handleGenerateRandom}
                  disabled={isLoading}
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold hover:shadow-lg transition-transform hover:scale-105 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="loading-spinner w-5 h-5" />
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-5 h-5" />
                      <span>Generate Optimal</span>
                    </>
                  )}
                </button>
                
                <button
                  onClick={handleClearAll}
                  className="w-full py-3 rounded-lg border-2 border-red-500 text-red-400 font-semibold hover:bg-red-500/10 transition-colors"
                >
                  Clear All
                </button>
                
                <button
                  onClick={handleRunSimulation}
                  disabled={processCount === 0 || isLoading}
                  className="w-full py-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg hover:shadow-xl transition-transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <>
                      <div className="loading-spinner w-5 h-5" />
                      <span>Running...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" />
                      <span>Run Simulation</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Panel - Process Table */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="glass-card p-6 rounded-2xl">
              <h2 className="text-2xl font-bold mb-6 text-white">
                Process Queue ({processCount})
              </h2>
              
              <ProcessTable
                processes={processes}
                onDelete={handleDeleteProcess}
                onEdit={handleEditProcess}
              />
            </div>
          </motion.div>
        </div>

        {/* Results Section - Lazy loaded */}
        {showResults && comparisonResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {/* Export Buttons - Simplified animations */}
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={handleDownloadPDF}
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold flex items-center space-x-2 hover:shadow-lg transition-transform hover:scale-105"
              >
                <FileText className="w-5 h-5" />
                <span>Download PDF</span>
              </button>
              
              <button
                onClick={handleExportCSV}
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-green-500 to-teal-600 text-white font-semibold flex items-center space-x-2 hover:shadow-lg transition-transform hover:scale-105"
              >
                <Download className="w-5 h-5" />
                <span>Export CSV</span>
              </button>
            </div>

            {/* Lazy loaded components with suspense */}
            <Suspense fallback={<ComponentLoader />}>
              <SimulationResults comparisonResult={comparisonResult} />
            </Suspense>
            
            {/* Gantt Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Suspense fallback={<ComponentLoader />}>
                <GanttChart
                  title="BeastAlgo (ADPQ-SJF) Gantt Chart"
                  ganttData={comparisonResult.adpq.ganttChart}
                  algorithm="BeastAlgo"
                />
              </Suspense>
              <Suspense fallback={<ComponentLoader />}>
                <GanttChart
                  title="Traditional SJF Gantt Chart"
                  ganttData={comparisonResult.sjf.ganttChart}
                  algorithm="SJF"
                />
              </Suspense>
            </div>
            
            {/* Comparison Panel */}
            <Suspense fallback={<ComponentLoader />}>
              <ComparisonPanel comparisonResult={comparisonResult} />
            </Suspense>
          </motion.div>
        )}
      </div>
    </div>
  );
}
