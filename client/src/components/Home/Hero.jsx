import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Users, Star, GraduationCap, CheckCircle } from 'lucide-react'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  }

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] -mr-96 -mt-96" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] -ml-48 -mb-48" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Content */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full">
            <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-black uppercase tracking-[0.2em] text-accent">Join the Elite 1%</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-6xl md:text-7xl lg:text-8xl font-black text-primary leading-[0.95] tracking-tighter">
            Speak English <br />
            <span className="text-accent italic font-medium">With Confidence.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-600 max-w-lg leading-relaxed">
            Transform your communication skills with expert trainers at Spartans English Academy. Master the art of global conversation.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-6">
            <button className="btn-primary flex items-center space-x-3 group w-full sm:w-auto justify-center">
              <span>Book Free Demo</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button className="flex items-center space-x-4 font-bold text-primary group hover:text-accent transition-colors">
              <div className="w-14 h-14 rounded-full border-2 border-slate-200 flex items-center justify-center group-hover:border-accent transition-colors relative">
                <Play size={20} className="fill-primary group-hover:fill-accent transition-colors ml-1" />
                <div className="absolute inset-0 rounded-full border-2 border-accent scale-100 opacity-0 group-hover:scale-125 group-hover:opacity-100 transition-all duration-500" />
              </div>
              <span>Watch Story</span>
            </button>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-slate-200">
            {[
              { label: '10,000+', sub: 'Students', icon: Users },
              { label: 'Expert', sub: 'Trainers', icon: Star },
              { label: 'Hybrid', sub: 'Classes', icon: GraduationCap },
              { label: '95%', sub: 'Success', icon: CheckCircle },
            ].map((stat, i) => (
              <div key={i} className="space-y-1">
                <div className="flex items-center space-x-2 text-accent">
                  <stat.icon size={16} />
                  <span className="text-xl font-black text-primary">{stat.label}</span>
                </div>
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">{stat.sub}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Visuals */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl shadow-primary/20 aspect-[4/5] lg:aspect-square group">
            <img 
              src="https://images.unsplash.com/photo-1523240715639-9a67a0e71d8b?q=80&w=2070&auto=format&fit=crop" 
              alt="Confident Students" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
            
            {/* Floating Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-12 -left-8 glass p-5 rounded-2xl shadow-xl hidden md:block"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Verified</p>
                  <p className="text-lg font-black text-primary">IELTS 8.5 Band</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-12 -right-8 glass p-5 rounded-2xl shadow-xl hidden md:block"
            >
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="Student" />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Global Community</p>
                  <p className="text-md font-black text-primary">Join 500+ Active</p>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Background shapes */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
