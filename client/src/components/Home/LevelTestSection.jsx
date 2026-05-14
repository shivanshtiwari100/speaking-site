import React from 'react'
import { motion } from 'framer-motion'
import { Zap, Trophy, Target, BarChart3, ArrowRight } from 'lucide-react'

const LevelTest = () => {
  return (
    <section className="section-padding bg-primary relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/5 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 rounded-full">
            <Zap className="text-accent fill-accent" size={16} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Smart Evaluation</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black text-white leading-tight">
            Check Your <br />
            <span className="text-accent italic">English Proficiency.</span>
          </h2>
          
          <p className="text-lg text-slate-300 leading-relaxed max-w-lg">
            Not sure where to start? Take our 10-minute adaptive level test and get a detailed analysis of your speaking, listening, and grammar skills.
          </p>

          <div className="grid grid-cols-2 gap-6 pb-4">
            {[
              { label: 'Instant Result', icon: Trophy },
              { label: 'Adaptive Difficulty', icon: Target },
              { label: 'Skill Breakdown', icon: BarChart3 },
              { label: 'CEFR Standards', icon: Zap },
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent border border-white/10">
                  <item.icon size={20} />
                </div>
                <span className="text-sm font-bold text-white/80">{item.label}</span>
              </div>
            ))}
          </div>

          <button className="btn-primary bg-white text-primary hover:bg-slate-100 hover:text-primary hover:shadow-white/20">
            Start Test Now
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="glass-dark rounded-[40px] p-10 relative z-10">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-xl font-black text-white">Test Dashboard</h3>
              <div className="px-4 py-1.5 bg-accent/20 rounded-full border border-accent/30">
                <span className="text-[10px] font-black uppercase tracking-widest text-accent">Active</span>
              </div>
            </div>

            <div className="space-y-8">
              {[
                { label: 'Grammar', value: 85, color: 'bg-accent' },
                { label: 'Vocabulary', value: 62, color: 'bg-blue-400' },
                { label: 'Fluency', value: 48, color: 'bg-indigo-400' },
                { label: 'Pronunciation', value: 74, color: 'bg-violet-400' },
              ].map((stat, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex justify-between text-sm font-bold text-white/70">
                    <span>{stat.label}</span>
                    <span>{stat.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stat.value}%` }}
                      transition={{ duration: 1.5, delay: i * 0.2 }}
                      className={`h-full ${stat.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Your Estimated Level</p>
                <p className="text-3xl font-black text-white">B2 Upper Int.</p>
              </div>
              <div className="w-16 h-16 rounded-full bg-accent/20 border-4 border-accent flex items-center justify-center text-accent text-xl font-black">
                78
              </div>
            </div>
          </div>

          {/* Decorative floating elements */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-10 -right-10 w-32 h-32 bg-accent rounded-[30px] -z-0 rotate-12 blur-2xl opacity-20"
          />
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500 rounded-full -z-0 blur-3xl opacity-10"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default LevelTest
