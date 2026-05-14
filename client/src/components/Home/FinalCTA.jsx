import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

const FinalCTA = () => {
  return (
    <section className="section-padding pt-0 pb-32">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative rounded-[50px] overflow-hidden bg-primary p-12 md:p-24 text-center"
      >
        {/* Background Patterns */}
        <div className="absolute top-0 right-0 w-full h-full">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px] -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] -ml-24 -mb-24" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-6 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20"
          >
            <Sparkles className="text-accent" size={16} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Enrollment Open for 2026</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white leading-[0.95] tracking-tighter"
          >
            Start Your English <br />
            <span className="text-accent italic">Speaking Journey Today.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto"
          >
            Join 10,000+ students who transformed their lives with Spartans. Limited slots available for the upcoming batch.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <button className="btn-primary bg-white text-primary hover:bg-slate-100 hover:text-primary hover:shadow-white/20 px-12 py-5 text-lg">
              Join Now
            </button>
            <button className="px-12 py-5 border-2 border-white/20 text-white rounded-full font-bold hover:bg-white/10 transition-all flex items-center space-x-3 text-lg">
              <span>Book Free Demo</span>
              <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/2 left-12 -translate-y-1/2 hidden lg:block">
          <div className="w-24 h-24 border-4 border-white/5 rounded-3xl rotate-45 animate-float" />
        </div>
        <div className="absolute bottom-12 right-24 hidden lg:block">
          <div className="w-16 h-16 bg-accent/20 rounded-full animate-pulse" />
        </div>
      </motion.div>
    </section>
  )
}

export default FinalCTA
