import React from 'react';
import { motion } from 'motion/react';
import { Plus, LayoutGrid, List, Filter, MoreHorizontal, Calendar, AlertCircle, User } from 'lucide-react';
import { Task, Project, TaskStatus } from '../types';
import { cn } from '../lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface ProjectViewProps {
  project: Project;
  tasks: Task[];
  onAddTask: () => void;
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void;
}

export const ProjectView: React.FC<ProjectViewProps> = ({ project, tasks, onAddTask, onUpdateTask }) => {
  const columns: { label: string, status: TaskStatus, color: string }[] = [
    { label: 'To Do', status: 'todo', color: 'bg-gray-100' },
    { label: 'In Progress', status: 'in-progress', color: 'bg-blue-100' },
    { label: 'Completed', status: 'completed', color: 'bg-green-100' }
  ];

  return (
    <div id="project-view" className="flex flex-col h-full overflow-hidden">
      <header className="px-8 py-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">{project.name}</h2>
          <p className="text-sm text-gray-500">{project.description || 'No description provided.'}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2 mr-4">
            {project.memberIds.map((id, i) => (
              <div key={id} className="w-8 h-8 rounded-full border-2 border-white bg-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-600 ring-1 ring-gray-100">
                {id.substring(0, 2).toUpperCase()}
              </div>
            ))}
          </div>
          <button 
            onClick={onAddTask}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        </div>
      </header>

      <div className="px-8 pb-4 flex items-center gap-4 text-sm font-medium text-gray-500 border-b border-gray-200">
        <button className="flex items-center gap-1.5 text-indigo-600 border-b-2 border-indigo-600 pb-2 px-1">
          <LayoutGrid className="w-4 h-4" /> Board
        </button>
        <button className="flex items-center gap-1.5 hover:text-gray-900 pb-2 px-1">
          <List className="w-4 h-4" /> List
        </button>
        <div className="ml-auto flex items-center gap-4">
          <button className="flex items-center gap-1.5 hover:text-gray-900">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto p-8 bg-gray-50/30">
        <div className="flex gap-6 h-full">
          {columns.map(col => (
            <div key={col.status} className="w-80 flex flex-col gap-4 flex-shrink-0">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <span className={cn("w-2 h-2 rounded-full", {
                    'bg-gray-400': col.status === 'todo',
                    'bg-blue-500': col.status === 'in-progress',
                    'bg-green-500': col.status === 'completed'
                  })}></span>
                  <h3 className="font-semibold text-gray-900">{col.label}</h3>
                  <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                    {tasks.filter(t => t.status === col.status).length}
                  </span>
                </div>
                <MoreHorizontal className="w-4 h-4 text-gray-400" />
              </div>

              <div className="flex flex-col gap-3 min-h-[100px]">
                {tasks.filter(t => t.status === col.status).map(task => (
                  <TaskCard key={task.id} task={task} onClick={() => {}} />
                ))}
                <button 
                  onClick={onAddTask}
                  className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 hover:border-indigo-300 hover:text-indigo-500 transition-all flex items-center justify-center gap-2 text-sm font-medium"
                >
                  <Plus className="w-4 h-4" /> Add Task
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const TaskCard: React.FC<{ task: Task, onClick: () => void }> = ({ task, onClick }) => {
  const priorityColors = {
    low: 'text-gray-600 bg-gray-100',
    medium: 'text-orange-600 bg-orange-100',
    high: 'text-red-600 bg-red-100'
  };

  return (
    <motion.div 
      layoutId={task.id}
      className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-2">
        <span className={cn("text-[10px] font-bold uppercase px-2 py-0.5 rounded-md", priorityColors[task.priority])}>
          {task.priority}
        </span>
        <MoreHorizontal className="w-4 h-4 text-gray-300 group-hover:text-gray-400 opacity-0 group-hover:opacity-100 transition-all" />
      </div>
      <h4 className="font-medium text-gray-900 mb-2 leading-tight">{task.title}</h4>
      <p className="text-sm text-gray-500 line-clamp-2 mb-4 leading-relaxed">{task.description}</p>
      
      <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
        <div className="flex items-center gap-3 text-[10px] font-medium text-gray-400">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{task.dueDate ? formatDistanceToNow(task.dueDate.toDate(), { addSuffix: true }) : 'No due date'}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {task.assigneeId ? (
            <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-[8px] font-bold text-indigo-600 border border-white">
              {task.assigneeName?.substring(0, 2).toUpperCase()}
            </div>
          ) : (
            <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 border border-white">
              <User className="w-3 h-3" />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
