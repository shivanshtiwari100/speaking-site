import React from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Globe, Users, Mic, Presentation, Briefcase, UserCheck, Heart } from 'lucide-react'

const features = [
  {
    title: 'Spoken English',
    desc: 'Master the art of fluent and natural English conversation.',
    icon: MessageSquare,
    color: 'bg-blue-500'
  },
  {
    title: 'IELTS Preparation',
    desc: 'Expert coaching to help you achieve your desired band score.',
    icon: Globe,
    color: 'bg-indigo-500'
  },
  {
    title: 'Personality Development',
    desc: 'Build confidence and refine your overall persona.',
    icon: UserCheck,
    color: 'bg-violet-500'
  },
  {
    title: 'Public Speaking',
    desc: 'Overcome stage fear and deliver powerful presentations.',
    icon: Mic,
    color: 'bg-purple-500'
  },
  {
    title: 'Interview Preparation',
    desc: 'Crack high-stakes interviews with expert mock sessions.',
    icon: Briefcase,
    color: 'bg-blue-600'
  },
  {
    title: 'Business Communication',
    desc: 'Professional English for meetings, emails, and reports.',
    icon: Presentation,
    color: 'bg-indigo-600'
  },
  {
    title: 'Group Discussions',
    desc: 'Learn to lead and contribute effectively in GDs.',
    icon: Users,
    color: 'bg-violet-600'
  },
  {
    title: 'Soft Skills Training',
    desc: 'Essential life skills for professional and personal growth.',
    icon: Heart,
    color: 'bg-purple-600'
  }
]

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-3xl mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-100 rounded-full mb-6"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Why Spartans?</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black text-primary leading-tight mb-8"
        >
          Elevate Your Skills With Our <br />
          <span className="text-accent italic">Elite Training Modules.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg text-slate-500 leading-relaxed"
        >
          We don't just teach English; we transform your entire communication ecosystem. Our curriculum is designed for modern professionals and ambitious students.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -10 }}
            className="p-8 rounded-3xl bg-slate-50 border border-slate-100 group transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5"
          >
            <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-primary/10 group-hover:rotate-12 transition-transform`}>
              <item.icon size={28} />
            </div>
            <h3 className="text-xl font-black text-primary mb-4">{item.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">{item.desc}</p>
            <div className="flex items-center text-accent text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
              <span>Learn More</span>
              <div className="w-8 h-0.5 bg-accent ml-2" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default WhyChooseUs
