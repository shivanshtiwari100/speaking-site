import React from 'react'
import { motion } from 'framer-motion'
import { Target, Users, Shield, TrendingUp, Award, Globe } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 overflow-hidden">
      {/* Academy Story */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading 
                subtitle="Our Story"
                title="Building a Bridge to Global Communication"
                description="Founded in 2015, FluentRise Academy started with a simple mission: to make high-quality English education accessible to everyone, regardless of their background."
              />
              <p className="text-slate-600 mb-8 leading-relaxed">
                What began as a small classroom with 10 students has now grown into a global community of over 10,000 learners. We believe that language is not just about words; it's about confidence, culture, and connection.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="text-3xl font-black text-primary mb-1">10k+</div>
                  <div className="text-sm font-bold text-slate-500">Global Students</div>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="text-3xl font-black text-primary mb-1">50+</div>
                  <div className="text-sm font-bold text-slate-500">Expert Trainers</div>
                </div>
              </div>
            </motion.div>
            
            <div className="relative">
              <div className="aspect-square rounded-[60px] bg-primary overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                  alt="Team collaboration" 
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-0" />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-10 -left-10 w-32 h-32 border-4 border-dashed border-primary/20 rounded-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
            <div className="p-12 rounded-[40px] bg-white/5 backdrop-blur-xl border border-white/10">
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-8 shadow-xl shadow-primary/20">
                <Target size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
              <p className="text-slate-400 text-lg leading-relaxed">
                To empower individuals with the linguistic tools and confidence they need to succeed in a globalized world, fostering a culture of continuous learning and mutual respect.
              </p>
            </div>
            <div className="p-12 rounded-[40px] bg-white/5 backdrop-blur-xl border border-white/10">
              <div className="w-16 h-16 rounded-2xl bg-primary-light flex items-center justify-center mb-8 shadow-xl shadow-blue-500/20">
                <Globe size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
              <p className="text-slate-400 text-lg leading-relaxed">
                To become the world's most trusted partner in language education, recognized for our innovative methodology and student-centric approach.
              </p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-primary rounded-full blur-[120px]" />
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            subtitle="Our Values"
            title="What Defines FluentRise"
            center
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Shield />, title: 'Integrity', desc: 'We believe in honest, transparent, and high-quality education above all else.' },
              { icon: <TrendingUp />, title: 'Innovation', desc: 'Constant improvement of our teaching methods based on the latest research.' },
              { icon: <Users />, title: 'Community', desc: 'Creating a supportive environment where every student feels valued.' },
            ].map((value, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[32px] bg-white border border-slate-100 shadow-sm hover:shadow-2xl transition-all text-center"
              >
                <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-8 text-primary">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h4>
                <p className="text-slate-500 text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
