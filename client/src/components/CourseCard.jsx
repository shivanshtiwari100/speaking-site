import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Clock, BarChart, ArrowRight } from 'lucide-react'

const CourseCard = ({ course }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 group"
    >
      <div className="relative h-56 overflow-hidden">
        <img 
          src={course.image || 'https://via.placeholder.com/400x300'} 
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary">
          {course.level}
        </div>
      </div>
      
      <div className="p-8">
        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
          {course.title}
        </h3>
        <p className="text-slate-500 text-sm mb-6 line-clamp-2">
          {course.description}
        </p>
        
        <div className="flex items-center justify-between py-4 border-t border-slate-50 mb-6">
          <div className="flex items-center space-x-1.5 text-slate-500 text-xs">
            <Clock size={14} className="text-primary" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center space-x-1.5 text-slate-500 text-xs">
            <BookOpen size={14} className="text-primary" />
            <span>12 Modules</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-2xl font-extrabold text-slate-900">
            ${course.price}
          </div>
          <button className="w-10 h-10 rounded-full bg-slate-100 text-slate-900 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default CourseCard
