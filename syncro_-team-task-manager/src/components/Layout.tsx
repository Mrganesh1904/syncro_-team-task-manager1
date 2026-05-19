import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Layout, Clock, ListTodo, Users, LogOut, Search, Plus, Bell, ChevronRight, Hash, Star } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { auth } from '../lib/firebase';
import { cn } from '../lib/utils';

export const Navbar: React.FC = () => {
  const { profile } = useAuth();

  return (
    <nav id="navbar" className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-2">
        <div className="bg-indigo-600 p-1.5 rounded-lg">
          <CheckCircle2 className="w-6 h-6 text-white" />
        </div>
        <span className="font-bold text-xl tracking-tight text-gray-900">Syncro</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-64 transition-all"
          />
        </div>

        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="h-8 w-px bg-gray-200 mx-2"></div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-900">{profile?.displayName || 'User'}</p>
            <p className="text-xs text-gray-500 capitalize">{profile?.role}</p>
          </div>
          <img 
            src={profile?.photoURL || `https://ui-avatars.com/api/?name=${profile?.displayName || 'U'}&background=random`} 
            alt="Profile" 
            className="w-9 h-9 rounded-full border border-gray-200 object-cover"
          />
          <button 
            onClick={() => auth.signOut()}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export const Sidebar: React.FC<{ projects: any[], activeProject: string | null, onProjectSelect: (id: string | null) => void }> = ({ projects, activeProject, onProjectSelect }) => {
  return (
    <aside id="sidebar" className="w-64 border-r border-gray-200 h-[calc(100vh-64px)] bg-gray-50/50 flex flex-col p-4 overflow-y-auto">
      <div className="space-y-1 mb-8">
        <SidebarItem 
          icon={<Layout className="w-4 h-4" />} 
          label="Dashboard" 
          active={activeProject === null} 
          onClick={() => onProjectSelect(null)} 
        />
        <SidebarItem icon={<Clock className="w-4 h-4" />} label="Recent" />
        <SidebarItem icon={<Star className="w-4 h-4" />} label="Starred" />
      </div>

      <div>
        <div className="flex items-center justify-between px-3 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          <span>Projects</span>
          <button className="hover:text-indigo-600 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-1">
          {projects.map(project => (
            <SidebarItem 
              key={project.id}
              icon={<Hash className="w-4 h-4" />} 
              label={project.name} 
              active={activeProject === project.id}
              onClick={() => onProjectSelect(project.id)}
            />
          ))}
        </div>
      </div>

      <div className="mt-auto pt-6 border-t border-gray-200">
        <SidebarItem icon={<Users className="w-4 h-4" />} label="Team Members" />
      </div>
    </aside>
  );
};

const SidebarItem: React.FC<{ icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={cn(
      "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all group",
      active 
        ? "bg-indigo-50 text-indigo-700 font-medium" 
        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
    )}
  >
    <div className="flex items-center gap-3">
      <span className={cn(active ? "text-indigo-600" : "text-gray-400 group-hover:text-gray-600")}>{icon}</span>
      <span>{label}</span>
    </div>
    {active && <div className="w-1.5 h-1.5 rounded-full bg-indigo-600"></div>}
  </button>
);
