import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Archive, PlusCircle, BookOpen, Calendar, 
  Users, CheckSquare, FileQuestion, BarChart3, FileText, 
  Image as ImageIcon, LogOut 
} from 'lucide-react';
import RafoanCloudBadge from './RafoanCloudBadge.jsx';

export default function Sidebar({ role, onLogout }) {
  const allLinks = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ['admin', 'faculty', 'viewer'] },
    { to: "/archive", label: "Batch Archive Viewer", icon: Archive, roles: ['admin', 'faculty', 'viewer'] },
    { to: "/setup", label: "New Batch Setup", icon: PlusCircle, roles: ['admin'] },
    { to: "/templates", label: "Document & Templates", icon: FileText, roles: ['admin', 'faculty', 'viewer'] },
    { to: "/syllabus", label: "Syllabus Manager", icon: BookOpen, roles: ['admin', 'faculty', 'viewer'] },
    { to: "/schedule", label: "Schedule Manager", icon: Calendar, roles: ['admin', 'faculty', 'viewer'] },
    { to: "/students", label: "Student Master", icon: Users, roles: ['admin', 'faculty', 'viewer'] },
    { to: "/attendance", label: "Attendance Module", icon: CheckSquare, roles: ['admin', 'faculty'] },
    { to: "/assessment", label: "Assessment Module", icon: FileQuestion, roles: ['admin', 'faculty', 'viewer'] },
    { to: "/results", label: "Result Analysis", icon: BarChart3, roles: ['admin', 'faculty', 'viewer'] },
    { to: "/sip-report", label: "SIP Report Generator", icon: FileText, roles: ['admin', 'faculty', 'viewer'] },
    { to: "/photos", label: "Photo Gallery", icon: ImageIcon, roles: ['admin', 'faculty'] }
  ];

  const visibleLinks = allLinks.filter(link => link.roles.includes(role));

  return (
    <aside className="w-64 glass-card border-r border-white/10 flex flex-col justify-between h-screen fixed left-0 top-0 z-40 overflow-y-auto">
      <div className="flex-1 py-6 flex flex-col">
        {/* Branding header */}
        <div className="px-6 pb-6 border-b border-white/5 flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gradient-to-tr from-gold to-yellow-300 flex items-center justify-center font-bold text-navy-dark text-lg animate-pulse-gold">
            D
          </div>
          <div>
            <h1 className="text-sm font-bold text-gold tracking-wider uppercase">Deeksharambh</h1>
            <p className="text-[10px] text-gray-400">CSDA Portal v7.0</p>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="mt-6 px-4 space-y-1 overflow-y-auto flex-1">
          {visibleLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-navy/40 text-gold border-l-4 border-gold shadow-md' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <link.icon className="w-4 h-4" />
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Logout button */}
      <div className="p-4 border-t border-white/5">
        <div className="flex justify-center mb-3">
          <RafoanCloudBadge />
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
