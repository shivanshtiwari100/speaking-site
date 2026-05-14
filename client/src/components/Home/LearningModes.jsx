import React from 'react'
import { motion } from 'framer-motion'
import { Monitor, MapPin, Users, Zap, Shield } from 'lucide-react'

const modes = [
  {
    title: 'Online Classes',
    desc: 'Live interactive sessions with recorded backups. Learn from anywhere in the world.',
    icon: Monitor,
    features: ['Real-time interaction', 'LMS Access', 'Flexible timing'],
    color: 'from-blue-600 to-accent'
  },
  {
    title: 'Offline Classes',
    desc: 'Immersive face-to-face learning at our premium city centers. Best for networking.',
    icon: MapPin,
    features: ['Physical environment', 'Group activities', 'Modern infrastructure'],
    color: 'from-slate-800 to-primary'
  },
  {
    title: 'Hybrid Learning',
    desc: 'The best of both worlds. Attend physical classes and online workshops simultaneously.',
    icon: Zap,
    features: ['Dual mode flexibility', 'Wider community', 'Optimal pace'],
    color: 'from-indigo-600 to-violet-600'
  },
  {
    title: '1-to-1 Coaching',
    desc: 'Dedicated mentor for personalized growth. Maximum focus on your specific gaps.',
    icon: Shield,
    features: ['Personal mentor', 'Custom curriculum', '24/7 support'],
    color: 'from-accent to-blue-400'
  }
]

const LearningModes = () => {
  return (
    <section className="section-padding bg-white">
      <div className="text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black text-primary mb-6"
        >
          Learning Tailored <span className="text-accent italic">To Your Lifestyle.</span>
        </motion.h2>
        <p className="text-slate-500 max-w-2xl mx-auto">
          We believe education should be accessible and flexible. Choose the mode that fits your schedule and learning preference.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {modes.map((mode, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -10 }}
            className="group relative h-[450px] rounded-[40px] overflow-hidden shadow-xl"
          >
            {/* Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${mode.color} transition-all duration-500 group-hover:scale-110`} />
            
            {/* Content */}
            <div className="relative h-full p-10 flex flex-col justify-between text-white z-10">
              <div>
                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8">
                  <mode.icon size={28} />
                </div>
                <h3 className="text-2xl font-black mb-4">{mode.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed mb-8">{mode.desc}</p>
                
                <ul className="space-y-3">
                  {mode.features.map((f, i) => (
                    <li key={i} className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-white/90">
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className="w-full py-4 bg-white text-primary rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-colors">
                Explore Mode
              </button>
            </div>
            
            {/* Decorative Icon in background */}
            <mode.icon size={200} className="absolute -bottom-10 -right-10 text-white/5 group-hover:scale-125 transition-transform duration-700" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default LearningModes
