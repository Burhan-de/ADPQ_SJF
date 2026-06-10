'use client';

import { Suspense, lazy } from 'react';
import { Cpu } from 'lucide-react';

// Lazy load Three.js component
const ThreejsVisualization = lazy(() => import('./ThreejsVisualization'));

export default function OptimizedCPUVisualization() {
  return (
    <div className="w-full h-full rounded-2xl overflow-hidden glass-card flex items-center justify-center">
      <Suspense fallback={
        <div className="flex flex-col items-center justify-center space-y-4">
          <Cpu className="w-20 h-20 text-cyan-400 animate-pulse" />
          <p className="text-gray-400">Loading 3D Visualization...</p>
        </div>
      }>
        <ThreejsVisualization />
      </Suspense>
    </div>
  );
}
