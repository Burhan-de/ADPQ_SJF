'use client';

import { memo } from 'react';
import { Process } from '../types';
import { Trash2 } from 'lucide-react';

interface ProcessTableProps {
  processes: Process[];
  onDelete: (id: string) => void;
  onEdit: (id: string, process: Process) => void;
}

const ProcessTable = memo(function ProcessTable({ processes, onDelete }: ProcessTableProps) {
  if (processes.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-lg">No processes added yet</p>
        <p className="text-sm mt-2">Add processes using the form on the left</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table>
        <thead>
          <tr>
            <th>Process</th>
            <th>Arrival Time</th>
            <th>Burst Time</th>
            <th>Priority</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {processes.map((process) => (
            <tr key={process.id}>
              <td className="font-bold text-cyan-400">{process.id}</td>
              <td>{process.arrivalTime}</td>
              <td>{process.burstTime}</td>
              <td>{process.priority}</td>
              <td>
                <button
                  onClick={() => onDelete(process.id)}
                  className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                  title="Delete"
                  aria-label={`Delete ${process.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

export default ProcessTable;
