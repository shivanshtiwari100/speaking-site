import React from 'react'
import { motion } from 'framer-motion'
import { Linkedin, Twitter, Globe, Award } from 'lucide-react'

const trainers = [
  {
    name: 'Dr. Sarah Mitchell',
    role: 'Head of IELTS',
    exp: '15+ Years Experience',
    qual: 'Ph.D. in Linguistics, Cambridge',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop'
  },
  {
    name: 'James Harrison',
    role: 'Business English Expert',
    exp: '10+ Years Experience',
    qual: 'MBA, Harvard University',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Spoken English Coach',
    exp: '8+ Years Experience',
    qual: 'TESOL Certified Trainer',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop'
  },
  {
    name: 'Michael Chen',
    role: 'Personality Dev Mentor',
    exp: '12+ Years Experience',
    qual: 'Certified Soft Skills Trainer',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop'
  }
]

const Trainers = () => {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-100 rounded-full mb-6"
          >
            <Award className="text-accent" size={16} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">World-Class Mentors</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-primary leading-tight"
          >
            Learn From The <br />
            <span className="text-accent italic">Industry Pioneers.</span>
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-500 max-w-sm mb-2"
        >
          Our trainers are more than just teachers; they are mentors who have coached CEOs, public figures, and thousands of successful students.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {trainers.map((trainer, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group relative"
          >
            <div className="relative aspect-[3/4] rounded-[40px] overflow-hidden mb-6">
              <img 
                src={trainer.image} 
                alt={trainer.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              
              {/* Hover Socials */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-4 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                {[Linkedin, Twitter, Globe].map((Icon, i) => (
                  <button key={i} className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center hover:bg-accent hover:text-white transition-colors shadow-xl">
                    <Icon size={18} />
                  </button>
                ))}
              </div>
            </div>

            <div className="text-center">
              <h3 className="text-xl font-black text-primary mb-1">{trainer.name}</h3>
              <p className="text-accent font-bold text-[10px] uppercase tracking-widest mb-4">{trainer.role}</p>
              <div className="flex flex-col space-y-1">
                <span className="text-xs font-medium text-slate-500">{trainer.exp}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase">{trainer.qual}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Trainers
