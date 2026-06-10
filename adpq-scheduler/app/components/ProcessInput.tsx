'use client';

import { useState } from 'react';
import { Process } from '../types';
import { Plus } from 'lucide-react';

interface ProcessInputProps {
  onAddProcess: (process: Process) => void;
}

export default function ProcessInput({ onAddProcess }: ProcessInputProps) {
  const [formData, setFormData] = useState({
    id: '',
    arrivalTime: '',
    burstTime: '',
    priority: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.id || !formData.arrivalTime || !formData.burstTime || !formData.priority) {
      return;
    }

    const process: Process = {
      id: formData.id,
      arrivalTime: parseInt(formData.arrivalTime),
      burstTime: parseInt(formData.burstTime),
      priority: parseInt(formData.priority)
    };

    onAddProcess(process);
    
    // Reset form
    setFormData({
      id: '',
      arrivalTime: '',
      burstTime: '',
      priority: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-cyan-400 mb-2">
          Process ID
        </label>
        <input
          type="text"
          value={formData.id}
          onChange={(e) => setFormData({ ...formData, id: e.target.value })}
          placeholder="e.g., P1"
          className="w-full"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-cyan-400 mb-2">
          Arrival Time
        </label>
        <input
          type="number"
          min="0"
          value={formData.arrivalTime}
          onChange={(e) => setFormData({ ...formData, arrivalTime: e.target.value })}
          placeholder="e.g., 0"
          className="w-full"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-cyan-400 mb-2">
          Burst Time
        </label>
        <input
          type="number"
          min="1"
          value={formData.burstTime}
          onChange={(e) => setFormData({ ...formData, burstTime: e.target.value })}
          placeholder="e.g., 5"
          className="w-full"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-cyan-400 mb-2">
          Priority
        </label>
        <input
          type="number"
          min="1"
          value={formData.priority}
          onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
          placeholder="e.g., 3"
          className="w-full"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center space-x-2"
      >
        <Plus className="w-5 h-5" />
        <span>Add Process</span>
      </button>
    </form>
  );
}
