import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Layout, Book, Calendar, Award, 
  MessageCircle, Settings, LogOut, 
  PlayCircle, FileText, CheckCircle, Bell
} from 'lucide-react'

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Overview')

  const stats = [
    { label: 'Courses Enrolled', value: '3', icon: <Book />, color: 'bg-blue-500' },
    { label: 'Completed Lessons', value: '12/45', icon: <CheckCircle />, color: 'bg-green-500' },
    { label: 'Attendance', value: '92%', icon: <Calendar />, color: 'bg-purple-500' },
    { label: 'Certificates', value: '1', icon: <Award />, color: 'bg-amber-500' },
  ]

  const myCourses = [
    { title: 'Master Spoken English', progress: 65, nextClass: 'Today, 5:00 PM', instructor: 'Dr. Sarah Wilson' },
    { title: 'Business Communication', progress: 30, nextClass: 'Tomorrow, 10:00 AM', instructor: 'Mark Thompson' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 flex pt-20">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col p-6 h-[calc(100vh-80px)] sticky top-20">
        <div className="flex items-center space-x-3 p-4 mb-10 bg-slate-50 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">ST</div>
          <div>
            <div className="text-sm font-bold text-slate-900">Shivansh Tiwari</div>
            <div className="text-xs text-slate-500">Gold Member</div>
          </div>
        </div>

        <nav className="flex-grow space-y-2">
          {[
            { name: 'Overview', icon: <Layout size={20} /> },
            { name: 'My Courses', icon: <Book size={20} /> },
            { name: 'Schedule', icon: <Calendar size={20} /> },
            { name: 'Assignments', icon: <FileText size={20} /> },
            { name: 'Certificates', icon: <Award size={20} /> },
            { name: 'Doubt Support', icon: <MessageCircle size={20} /> },
          ].map(item => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center space-x-3 p-4 rounded-xl font-bold transition-all ${
                activeTab === item.name 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-primary'
              }`}
            >
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t border-slate-100">
          <button className="w-full flex items-center space-x-3 p-4 text-slate-500 hover:text-red-500 transition-all font-bold">
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-6 md:p-10 lg:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-display font-black text-slate-900">Student Dashboard</h1>
            <p className="text-slate-500">Welcome back! Continue your learning journey.</p>
          </div>
          <button className="p-3 bg-white border border-slate-200 rounded-full text-slate-500 relative">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-white rounded-full" />
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm"
            >
              <div className={`w-12 h-12 rounded-2xl ${stat.color} text-white flex items-center justify-center mb-4`}>
                {stat.icon}
              </div>
              <div className="text-3xl font-black text-slate-900 mb-1">{stat.value}</div>
              <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Active Courses */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900">Active Courses</h3>
              <button className="text-primary font-bold text-sm hover:underline">View All</button>
            </div>
            <div className="space-y-6">
              {myCourses.map((course, i) => (
                <div key={i} className="bg-white p-6 rounded-[32px] border border-slate-100 flex flex-col md:flex-row gap-6 items-center">
                  <div className="w-full md:w-48 h-32 rounded-2xl bg-slate-100 overflow-hidden shrink-0">
                    <div className="w-full h-full flex items-center justify-center bg-primary/5 text-primary">
                      <PlayCircle size={48} />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{course.title}</h4>
                    <div className="text-sm text-slate-500 mb-4">Instructor: {course.instructor}</div>
                    <div className="w-full h-2 bg-slate-100 rounded-full mb-4">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${course.progress}%` }}
                        className="h-full bg-primary rounded-full"
                      />
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-bold text-slate-900">{course.progress}% Completed</span>
                      <button className="px-6 py-2 bg-slate-900 text-white rounded-full font-bold hover:bg-primary transition-all">Resume</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar - Upcoming Classes */}
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-6">Upcoming Classes</h3>
            <div className="space-y-4">
              {[
                { title: 'Live Group Discussion', time: '5:00 PM', date: 'Today' },
                { title: 'Public Speaking Workshop', time: '10:00 AM', date: 'Tomorrow' },
                { title: '1-on-1 Mentor Session', time: '2:30 PM', date: '12 May' },
              ].map((session, i) => (
                <div key={i} className="p-5 bg-white rounded-2xl border-l-4 border-primary border border-slate-100">
                  <div className="text-xs font-bold text-primary mb-1">{session.date}, {session.time}</div>
                  <div className="text-sm font-bold text-slate-900">{session.title}</div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-8 bg-primary rounded-[32px] text-white relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="text-xl font-bold mb-4">Need Help?</h4>
                <p className="text-blue-100 text-sm mb-6">Connect with our AI assistant for instant doubt clearing.</p>
                <button className="w-full py-3 bg-white text-primary rounded-xl font-bold hover:bg-blue-50 transition-all">Launch AI Bot</button>
              </div>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard
