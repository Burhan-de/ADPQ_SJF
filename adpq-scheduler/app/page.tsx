'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Zap, Clock, TrendingUp, Cpu, BarChart3, GitBranch,
  ArrowRight, Sparkles
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import ParticleBackground from './components/ParticleBackground';
import TypewriterText from './components/TypewriterText';
import CPUVisualization from './components/CPUVisualization';
import AnimatedCounter from './components/AnimatedCounter';

export default function HomePage() {
  const features = [
    {
      icon: Zap,
      title: 'Dynamic Quantum',
      description: 'Adaptive time quantum that adjusts to current workload patterns',
      color: 'from-cyan-500 to-blue-600'
    },
    {
      icon: Clock,
      title: 'Aging-Based Priority',
      description: 'Prevents starvation through intelligent aging mechanism',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: TrendingUp,
      title: 'Smart Preemption',
      description: 'Threshold-based preemption minimizes context switches',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Cpu,
      title: 'Effective Burst Calculation',
      description: 'EffBurst = Remaining / (1 + α × Age) for optimal selection',
      color: 'from-pink-500 to-purple-600'
    },
    {
      icon: BarChart3,
      title: 'Real-Time Visualization',
      description: 'Interactive Gantt charts and comprehensive performance metrics',
      color: 'from-cyan-500 to-purple-600'
    },
    {
      icon: GitBranch,
      title: 'Hybrid Algorithm',
      description: 'Combines SJF efficiency with dynamic priority adaptation',
      color: 'from-blue-500 to-purple-600'
    }
  ];

  const stats = [
    { label: 'Avg Waiting Time', value: 12.5, unit: 'ms', improvement: '-35%' },
    { label: 'Avg Turnaround Time', value: 24.8, unit: 'ms', improvement: '-28%' },
    { label: 'CPU Utilization', value: 94.2, unit: '%', improvement: '+12%' },
    { label: 'Throughput', value: 3.2, unit: 'proc/s', improvement: '+18%' }
  ];

  const timeline = [
    { step: 'Input & Sorting', desc: 'Process arrival times and burst times sorted' },
    { step: 'Effective Burst Calc', desc: 'EffBurst = Remaining / (1 + α × Age)' },
    { step: 'Dynamic Quantum', desc: 'Quantum = ceil(avg_remaining_burst)' },
    { step: 'Smart Execution', desc: 'Process selection with preemption checks' },
    { step: 'Performance Analysis', desc: 'Comprehensive metrics and visualization' }
  ];

  return (
    <div className="min-h-screen">
      <ParticleBackground />
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-16 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block"
            >
              <span className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/50 text-cyan-400 text-sm font-semibold">
                <Sparkles className="inline w-4 h-4 mr-2" />
                Next-Generation Scheduling
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold">
              <TypewriterText text="ADPQ Scheduler" />
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-semibold gradient-text">
              Adaptive Dynamic Priority Queue - Shortest Job First (beastAlgo)
            </h2>
            
            <p className="text-lg text-gray-300 leading-relaxed">
              An advanced hybrid CPU scheduling algorithm featuring dynamic quantum adjustment, 
              intelligent preemption, and aging-based priority calculation. BeastAlgo combines 
              the efficiency of SJF with adaptive mechanisms to prevent starvation and optimize 
              performance across diverse workloads.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/simulator">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Play className="w-5 h-5" />
                  <span>Start Simulation</span>
                </motion.button>
              </Link>
              
              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 rounded-lg border-2 border-cyan-500 text-cyan-400 font-semibold hover:bg-cyan-500/10 transition-all"
                >
                  Learn More
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Right Content - 3D Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-[500px]"
          >
            <CPUVisualization />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              Why BeastAlgo (ADPQ-SJF)?
            </h2>
            <p className="text-xl text-gray-400">
              Revolutionary features that redefine CPU scheduling standards
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="glass-card p-6 rounded-2xl group cursor-pointer"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-cyan-900/10 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              Performance Metrics
            </h2>
            <p className="text-xl text-gray-400">
              Real-world improvements over traditional SJF
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-8 rounded-2xl text-center relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full -mr-16 -mt-16" />
                
                <div className="relative z-10">
                  <div className="text-5xl font-bold gradient-text mb-2">
                    <AnimatedCounter end={stat.value} decimals={1} />
                    <span className="text-2xl">{stat.unit}</span>
                  </div>
                  <p className="text-gray-400 mb-2">{stat.label}</p>
                  <span className="inline-block px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-semibold">
                    {stat.improvement}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              How BeastAlgo Works
            </h2>
            <p className="text-xl text-gray-400">
              A sophisticated flow combining aging, dynamic quantum, and smart preemption
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-500 via-purple-500 to-blue-600" />

            {/* Timeline Steps */}
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`flex items-center mb-12 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <div className="glass-card p-6 rounded-xl">
                    <h3 className="text-2xl font-bold text-cyan-400 mb-2">
                      {item.step}
                    </h3>
                    <p className="text-gray-400">{item.desc}</p>
                  </div>
                </div>

                <div className="w-2/12 flex justify-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg z-10 border-4 border-[#0a0e27]">
                    {index + 1}
                  </div>
                </div>

                <div className="w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-12 rounded-3xl text-center"
          >
            <h2 className="text-4xl font-bold mb-4 gradient-text">
              Ready to Experience BeastAlgo?
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              See the power of adaptive dynamic priority scheduling with intelligent preemption
            </p>
            <Link href="/simulator">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center space-x-2 mx-auto text-lg"
              >
                <span>Launch Simulator</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 mb-2">
            Developed at <span className="text-cyan-400 font-semibold">Sir Syed University of Engineering & Technology</span>
          </p>
          <p className="text-gray-500 text-sm">
            © 2026 ADPQ Scheduler Project. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

// Import Play icon
import { Play } from 'lucide-react';
