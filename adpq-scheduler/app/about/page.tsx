'use client';

import { motion } from 'framer-motion';
import { 
  Users, Award, Target, Code, Zap, Database, 
  Layers, ArrowRight, GraduationCap, BookOpen
} from 'lucide-react';
import { TeamMember } from '../types';
import ParticleBackground from '../components/ParticleBackground';

export default function AboutPage() {
  const teamMembers: TeamMember[] = [
    {
      name: 'Your Name',
      registration: '2021-CS-XXX',
      role: 'Team Lead & Algorithm Designer',
      photo: '/team/member1.jpg'
    },
    {
      name: 'Team Member 2',
      registration: '2021-CS-XXX',
      role: 'Frontend Developer',
      photo: '/team/member2.jpg'
    },
    {
      name: 'Team Member 3',
      registration: '2021-CS-XXX',
      role: 'Backend Developer',
      photo: '/team/member3.jpg'
    },
    {
      name: 'Team Member 4',
      registration: '2021-CS-XXX',
      role: 'UI/UX Designer',
      photo: '/team/member4.jpg'
    }
  ];

  const technologies = [
    { name: 'Next.js 15', icon: Code, color: 'from-cyan-500 to-blue-600' },
    { name: 'TypeScript', icon: Code, color: 'from-blue-500 to-purple-600' },
    { name: 'Python FastAPI', icon: Zap, color: 'from-green-500 to-cyan-600' },
    { name: 'Tailwind CSS', icon: Layers, color: 'from-cyan-500 to-teal-600' },
    { name: 'Three.js', icon: Database, color: 'from-purple-500 to-pink-600' },
    { name: 'Framer Motion', icon: Zap, color: 'from-pink-500 to-purple-600' },
  ];

  const objectives = [
    'Design and implement the beastAlgo hybrid scheduling algorithm with dynamic quantum',
    'Develop adaptive mechanisms for aging-based priority and smart preemption',
    'Create a modern, interactive web application for comprehensive algorithm visualization',
    'Provide detailed performance comparison between beastAlgo and traditional SJF',
    'Demonstrate practical application of advanced data structures and queue management',
    'Create an educational platform for understanding hybrid CPU scheduling concepts'
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <ParticleBackground />
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">
            About BeastAlgo Project
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A comprehensive research project exploring advanced hybrid CPU scheduling algorithms
            with adaptive quantum and intelligent preemption
          </p>
        </motion.div>

        {/* Project Overview */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="glass-card p-8 md:p-12 rounded-3xl">
            <div className="flex items-center space-x-3 mb-6">
              <BookOpen className="w-8 h-8 text-cyan-400" />
              <h2 className="text-3xl font-bold text-white">Project Overview</h2>
            </div>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                The <span className="text-cyan-400 font-semibold">beastAlgo - ADPQ-SJF</span> (Adaptive Dynamic 
                Priority Queue - Shortest Job First) represents a cutting-edge advancement in CPU process scheduling. 
                This hybrid algorithm combines the efficiency of SJF with sophisticated adaptive mechanisms including 
                dynamic quantum adjustment, aging-based priority calculation, and intelligent preemption.
              </p>
              <p>
                Unlike traditional schedulers, beastAlgo uses an <span className="text-cyan-400 font-semibold">
                Effective Burst</span> calculation: <code className="bg-black/30 px-2 py-1 rounded">
                EffBurst(P) = Remaining(P) / (1 + α × Age(P))</code>, where α = 0.4. This formula ensures that 
                processes with longer waiting times get prioritized, effectively preventing starvation while 
                maintaining the performance benefits of shortest-job-first scheduling.
              </p>
              <p>
                The algorithm features <span className="text-cyan-400 font-semibold">Smart Preemption</span> with a 
                threshold-based mechanism that minimizes context switches while ensuring responsiveness. When a new 
                process arrives, it only preempts the current process if its effective burst is significantly better 
                (threshold θ = 0.5), reducing unnecessary overhead.
              </p>
              <p>
                This project provides an interactive web platform that not only demonstrates beastAlgo&apos;s superior 
                performance but also serves as a comprehensive educational tool for understanding advanced CPU 
                scheduling concepts through real-time visualization and comparative analysis.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Architecture Diagram */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">
            System Architecture
          </h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4">
            {[
              { name: 'Frontend UI', desc: 'Next.js + React' },
              { name: 'API Layer', desc: 'RESTful FastAPI' },
              { name: 'BeastAlgo Engine', desc: 'ADPQ-SJF Hybrid' },
              { name: 'Performance Analyzer', desc: 'Metrics Calculator' },
              { name: 'Visualization', desc: 'Charts & Gantt' }
            ].map((item, index) => (
              <div key={index} className="flex items-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="glass-card p-6 rounded-xl text-center min-w-[180px]"
                >
                  <div className="text-cyan-400 font-bold text-lg mb-1">
                    {item.name}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {item.desc}
                  </div>
                </motion.div>
                {index < 4 && (
                  <ArrowRight className="w-6 h-6 text-cyan-400 mx-2 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </motion.section>

        {/* Technologies */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">
            Technologies Used
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech, index) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="glass-card p-6 rounded-xl"
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${tech.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{tech.name}</h3>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Project Objectives */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="glass-card p-8 md:p-12 rounded-3xl">
            <div className="flex items-center space-x-3 mb-8">
              <Target className="w-8 h-8 text-cyan-400" />
              <h2 className="text-3xl font-bold text-white">Project Objectives</h2>
            </div>
            <ul className="space-y-4">
              {objectives.map((objective, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">{index + 1}</span>
                  </div>
                  <span className="text-gray-300 text-lg">{objective}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* Team Members */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="flex items-center justify-center space-x-3 mb-12">
            <Users className="w-8 h-8 text-cyan-400" />
            <h2 className="text-3xl font-bold gradient-text">Our Team</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-card p-6 rounded-2xl text-center group"
              >
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-3xl font-bold group-hover:scale-110 transition-transform">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-cyan-400 text-sm mb-2">{member.registration}</p>
                <p className="text-gray-400 text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Supervisor */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="glass-card p-8 md:p-12 rounded-3xl max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-3 mb-8">
              <Award className="w-8 h-8 text-cyan-400" />
              <h2 className="text-3xl font-bold text-white">Project Supervisor</h2>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white text-4xl font-bold">
                S
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Dr. Supervisor Name</h3>
              <p className="text-cyan-400 mb-2">Associate Professor</p>
              <p className="text-gray-400">Department of Computer Science</p>
            </div>
          </div>
        </motion.section>

        {/* University */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-card p-8 md:p-12 rounded-3xl text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <GraduationCap className="w-10 h-10 text-cyan-400" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              Sir Syed University of Engineering & Technology
            </h2>
            <p className="text-xl text-cyan-400 mb-2">Department of Computer Science</p>
            <p className="text-gray-400">
              Academic Year 2026 • Final Year Project
            </p>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
