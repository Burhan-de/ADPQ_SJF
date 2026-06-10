'use client';

import { GanttItem } from '../types';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { useRef, useMemo, memo } from 'react';
import html2canvas from 'html2canvas';
import { toast } from 'react-hot-toast';

interface GanttChartProps {
  title: string;
  ganttData: GanttItem[];
  algorithm: string;
}

// Memoized Gantt bar component
const GanttBar = memo(({ item, maxTime, color, index }: {
  item: GanttItem;
  maxTime: number;
  color: string;
  index: number;
}) => {
  const leftPercent = (item.start / maxTime) * 100;
  const widthPercent = ((item.end - item.start) / maxTime) * 100;
  
  return (
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: `${widthPercent}%` }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="absolute h-full flex items-center justify-center border-r-2 border-white/40 group cursor-pointer"
      style={{
        left: `${leftPercent}%`,
        backgroundColor: color,
      }}
      title={`${item.processId}: ${item.start} → ${item.end} (${item.end - item.start}ms)`}
    >
      <span className="text-white font-bold text-lg drop-shadow-lg">
        {item.processId}
      </span>
      
      <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
        <div className="text-sm font-bold">{item.processId}</div>
        <div className="text-xs">Start: {item.start}ms</div>
        <div className="text-xs">End: {item.end}ms</div>
        <div className="text-xs">Duration: {item.end - item.start}ms</div>
      </div>
    </motion.div>
  );
});

GanttBar.displayName = 'GanttBar';

function GanttChart({ title, ganttData, algorithm }: GanttChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  
  // Memoize calculations
  const { maxTime, processColors, uniqueProcesses, timeMarkers, contextSwitches } = useMemo(() => {
    const maxT = Math.max(...ganttData.map(item => item.end));
    
    const colors: { [key: string]: string } = {};
    const colorPalette = [
      '#00d4ff', '#b700ff', '#00ff88', '#ff6b35',
      '#4ecdc4', '#ff006e', '#ffd60a', '#06ffa5',
    ];
    
    ganttData.forEach((item, index) => {
      if (!colors[item.processId]) {
        const colorIndex = Object.keys(colors).length % colorPalette.length;
        colors[item.processId] = colorPalette[colorIndex];
      }
    });
    
    const unique = Array.from(new Set(ganttData.map(item => item.processId)));
    
    const step = maxT <= 20 ? 1 : Math.ceil(maxT / 20);
    const markers = [];
    for (let i = 0; i <= maxT; i += step) {
      markers.push(i);
    }
    if (markers[markers.length - 1] !== maxT) {
      markers.push(maxT);
    }
    
    return {
      maxTime: maxT,
      processColors: colors,
      uniqueProcesses: unique,
      timeMarkers: markers,
      contextSwitches: ganttData.length - 1
    };
  }, [ganttData]);

  const handleDownloadChart = async () => {
    if (!chartRef.current) return;
    
    try {
      const canvas = await html2canvas(chartRef.current, {
        backgroundColor: '#1a1a2e',
        scale: 2
      });
      
      const link = document.createElement('a');
      link.download = `${algorithm}-gantt-chart.png`;
      link.href = canvas.toDataURL();
      link.click();
      
      toast.success('Gantt chart downloaded!');
    } catch (error) {
      toast.error('Failed to download chart');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-card p-6 rounded-2xl"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <button
          onClick={handleDownloadChart}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:shadow-lg transition-all flex items-center space-x-2"
        >
          <Download className="w-4 h-4" />
          <span>PNG</span>
        </button>
      </div>

      <div ref={chartRef} className="bg-white/5 p-8 rounded-xl border-2 border-white/10">
        <div className="relative">
          <div className="relative h-20 bg-white/10 rounded-lg border-2 border-white/20 overflow-hidden">
            {ganttData.map((item, index) => (
              <GanttBar
                key={`${item.processId}-${item.start}-${index}`}
                item={item}
                maxTime={maxTime}
                color={processColors[item.processId]}
                index={index}
              />
            ))}
          </div>

          <div className="relative mt-2">
            <div className="flex justify-between items-start">
              {timeMarkers.map((time, index) => (
                <div key={index} className="flex flex-col items-center" style={{ 
                  position: 'absolute',
                  left: `${(time / maxTime) * 100}%`,
                  transform: 'translateX(-50%)'
                }}>
                  <div className="w-px h-3 bg-cyan-400 mb-1" />
                  <span className="text-cyan-400 font-bold text-sm">{time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="flex flex-wrap gap-4 justify-center">
            {uniqueProcesses.map((processId) => (
              <div key={processId} className="flex items-center space-x-2">
                <div
                  className="w-6 h-6 rounded border-2 border-white/40"
                  style={{ backgroundColor: processColors[processId] }}
                />
                <span className="text-white font-semibold">{processId}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 text-center">
          <div className="text-sm text-gray-400">
            Total execution time: <span className="text-cyan-400 font-bold">{maxTime} ms</span>
            {' • '}
            Processes: <span className="text-cyan-400 font-bold">{uniqueProcesses.length}</span>
            {' • '}
            Context switches: <span className="text-cyan-400 font-bold">{contextSwitches}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default memo(GanttChart);
