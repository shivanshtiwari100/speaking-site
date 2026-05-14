import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ArrowRight, Play, CheckCircle, Star, User } from 'lucide-react'
import heroImg from '../assets/hero-bg.png'

const Hero = () => {
  const textRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()
    tl.fromTo('.hero-badge', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.5 })
      .fromTo('.hero-title', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, stagger: 0.2 }, '-=0.4')
      .fromTo('.hero-cta', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.6 }, '-=0.5')
      .fromTo('.hero-stats', { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.8, stagger: 0.1 }, '-=0.3')
  }, [])

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-slate-50">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-l-[100px] -z-10 hidden lg:block" />
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div ref={textRef}>
          <div className="hero-badge inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full mb-8">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-primary text-xs font-bold uppercase tracking-widest">Master English with Experts</span>
          </div>
          
          <h1 className="hero-title text-5xl md:text-7xl font-display font-extrabold text-slate-900 leading-[1.1] mb-6">
            Speak English <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light italic">
              Confidently.
            </span>
          </h1>
          
          <p className="hero-title text-xl text-slate-600 leading-relaxed mb-10 max-w-xl">
            Join FluentRise Academy and transform your communication skills with our international learning framework and expert trainers.
          </p>

          <div className="hero-cta flex flex-wrap gap-4 mb-12">
            <button className="btn-primary flex items-center space-x-2 group">
              <span>Book Free Demo</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn-secondary flex items-center space-x-2 group">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Play size={18} fill="currentColor" />
              </div>
              <span>Explore Courses</span>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { label: 'Students', value: '10k+', icon: <User size={20} /> },
              { label: 'Rating', value: '4.9/5', icon: <Star size={20} /> },
              { label: 'Success', value: '95%', icon: <CheckCircle size={20} /> },
            ].map((stat, i) => (
              <div key={i} className="hero-stats bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                <div className="text-primary mb-1">{stat.icon}</div>
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Media */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-700">
            <img 
              src={heroImg} 
              alt="FluentRise Students" 
              className="w-full h-auto object-cover scale-105 hover:scale-100 transition-transform duration-700"
            />
          </div>
          
          {/* Floating Card 1 */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-6 -left-6 z-20 glass p-5 rounded-2xl hidden md:block"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                <CheckCircle size={20} />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">Live Classes</div>
                <div className="text-xs text-slate-500">Starting in 5 mins</div>
              </div>
            </div>
          </motion.div>

          {/* Floating Card 2 */}
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-10 -right-6 z-20 glass p-6 rounded-2xl hidden md:block max-w-[200px]"
          >
            <div className="flex -space-x-2 mb-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-white bg-primary text-[10px] flex items-center justify-center text-white font-bold">
                +2k
              </div>
            </div>
            <div className="text-sm font-bold text-slate-900">Happy Learners</div>
            <p className="text-[10px] text-slate-500 mt-1">Joining from 50+ countries worldwide.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
