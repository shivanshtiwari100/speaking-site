import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, Star, ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react'

const testimonials = [
  {
    name: 'Aaryan Sharma',
    role: 'Software Engineer',
    review: 'Joining Spartans was a turning point. My confidence in meetings has skyrocketed. The trainers are incredibly patient and professional.',
    image: 'https://i.pravatar.cc/150?u=aaryan',
    rating: 5,
    transformation: 'Confidence: 40% → 95%'
  },
  {
    name: 'Priya Verma',
    role: 'IELTS Student',
    review: 'Achieved an 8.5 band in just 2 months! The mock tests and personalized feedback were exactly what I needed to ace the exam.',
    image: 'https://i.pravatar.cc/150?u=priya',
    rating: 5,
    transformation: 'Band Score: 6.0 → 8.5'
  },
  {
    name: 'Rahul Malhotra',
    role: 'Business Consultant',
    review: 'The Business English module is world-class. It helped me articulate complex ideas clearly to international clients. Highly recommended!',
    image: 'https://i.pravatar.cc/150?u=rahul',
    rating: 5,
    transformation: 'Articulation: Poor → Elite'
  }
]

const Testimonials = () => {
  const [index, setIndex] = useState(0)

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length)
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="section-padding bg-slate-50 relative overflow-hidden">
      <div className="absolute top-20 right-20 text-slate-100 opacity-50 hidden lg:block">
        <Quote size={300} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/10 rounded-full mb-6"
          >
            <Star className="text-accent fill-accent" size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Real Stories</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-primary"
          >
            Our Students, <span className="text-accent italic">Our Pride.</span>
          </motion.h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="glass p-10 md:p-16 rounded-[40px] shadow-2xl relative"
            >
              <Quote className="absolute top-12 left-12 text-accent/10" size={80} />
              
              <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                <div className="relative shrink-0">
                  <div className="w-40 h-40 rounded-full overflow-hidden border-8 border-white shadow-xl">
                    <img src={testimonials[index].image} alt={testimonials[index].name} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-accent text-white p-3 rounded-2xl shadow-lg">
                    <TrendingUp size={20} />
                  </div>
                </div>

                <div className="flex-grow">
                  <div className="flex space-x-1 mb-6">
                    {[...Array(testimonials[index].rating)].map((_, i) => (
                      <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl font-medium text-slate-700 italic leading-relaxed mb-8">
                    "{testimonials[index].review}"
                  </p>
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="text-xl font-black text-primary">{testimonials[index].name}</h4>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{testimonials[index].role}</p>
                    </div>
                    <div className="px-5 py-2 bg-slate-100 rounded-xl text-xs font-black text-accent uppercase tracking-widest border border-slate-200">
                      {testimonials[index].transformation}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center mt-12 space-x-6">
            <button onClick={prev} className="w-14 h-14 rounded-full border-2 border-slate-200 flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all active:scale-90">
              <ChevronLeft size={24} />
            </button>
            <button onClick={next} className="w-14 h-14 rounded-full border-2 border-slate-200 flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all active:scale-90">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
