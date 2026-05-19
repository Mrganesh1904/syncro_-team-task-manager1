import React from 'react';
import { motion } from 'motion/react';
import { BarChart3, TrendingUp, AlertCircle, CheckCircle2, Clock, Calendar as CalendarIcon, Plus } from 'lucide-react';
import { Task } from '../types';
import { cn } from '../lib/utils';

interface DashboardProps {
  tasks: Task[];
  projectsCount: number;
}

export const Dashboard: React.FC<DashboardProps> = ({ tasks, projectsCount }) => {
  const stats = [
    { label: 'Total Tasks', value: tasks.length, icon: <BarChart3 className="w-5 h-5" />, color: 'bg-indigo-500', trend: '+12% this week' },
    { label: 'In Progress', value: tasks.filter(t => t.status === 'in-progress').length, icon: <Clock className="w-5 h-5" />, color: 'bg-blue-500', trend: 'Active now' },
    { label: 'Completed', value: tasks.filter(t => t.status === 'completed').length, icon: <CheckCircle2 className="w-5 h-5" />, color: 'bg-green-500', trend: 'Great job!' },
    { label: 'Overdue', value: 0, icon: <AlertCircle className="w-5 h-5" />, color: 'bg-red-500', trend: 'Attention needed' },
  ];

  return (
    <div id="dashboard" className="p-8 overflow-y-auto h-full space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Workspace Dashboard</h1>
          <p className="text-gray-500">Welcome back. Here's what's happening with your projects.</p>
        </div>
        <div className="bg-white p-2 border border-gray-200 rounded-lg flex items-center gap-2 shadow-sm">
          <CalendarIcon className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-600">Today, May 19</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-2 rounded-xl text-white shadow-lg", stat.color)}>
                {stat.icon}
              </div>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900 leading-tight">{stat.value}</p>
            </div>
            <p className="mt-4 text-xs font-semibold text-green-600 bg-green-50 inline-block px-2 py-1 rounded-md">
              {stat.trend}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-900">Active Tasks</h3>
            <button className="text-sm text-indigo-600 font-semibold hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {tasks.slice(0, 5).map(task => (
              <div key={task.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100 group">
                <div className="flex items-center gap-4">
                  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center border-2 border-white ring-1 ring-gray-100", {
                    'bg-indigo-100 text-indigo-600': task.priority === 'high',
                    'bg-blue-100 text-blue-600': task.priority === 'medium',
                    'bg-gray-100 text-gray-600': task.priority === 'low',
                  })}>
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{task.title}</p>
                    <p className="text-xs text-gray-500">{task.status.replace('-', ' ')} • {task.priority} priority</p>
                  </div>
                </div>
                <div className="hidden sm:block text-right">
                  <p className="text-xs font-bold text-gray-400 mb-1">DUE DATE</p>
                  <p className="text-xs font-semibold text-gray-600">Today</p>
                </div>
              </div>
            ))}
            {tasks.length === 0 && (
              <div className="py-12 text-center">
                <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-gray-300" />
                </div>
                <p className="text-gray-500 font-medium">All caught up! No active tasks.</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h3 className="font-bold text-gray-900 mb-6">Project Overview</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
              <div>
                <p className="text-indigo-600 font-bold text-2xl">{projectsCount}</p>
                <p className="text-indigo-800 text-xs font-semibold uppercase tracking-wider">Active Projects</p>
              </div>
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-indigo-600">
                <BarChart3 className="w-6 h-6" />
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Quick Actions</h4>
              <button className="w-full flex items-center gap-3 p-3 text-sm font-medium text-gray-700 hover:bg-gray-50 bg-white border border-gray-100 rounded-xl transition-all shadow-sm">
                <Plus className="w-4 h-4 text-indigo-600" /> Create New Project
              </button>
              <button className="w-full flex items-center gap-3 p-3 text-sm font-medium text-gray-700 hover:bg-gray-50 bg-white border border-gray-100 rounded-xl transition-all shadow-sm">
                <TrendingUp className="w-4 h-4 text-green-500" /> Performance Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
