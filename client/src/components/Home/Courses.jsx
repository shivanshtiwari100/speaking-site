import React from 'react'
import { motion } from 'framer-motion'
import { Clock, Check, Star, ShieldCheck } from 'lucide-react'

const courses = [
  {
    title: 'Beginner English',
    duration: '3 Months',
    price: '$199',
    features: ['Basic Grammar', 'Vocabulary Building', 'Daily Conversation', 'Audio Lessons'],
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070&auto=format&fit=crop',
    tag: 'Popular'
  },
  {
    title: 'Intermediate English',
    duration: '4 Months',
    price: '$299',
    features: ['Complex Structures', 'Idiomatic Expressions', 'Fluency Drills', 'Writing Skills'],
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop',
    tag: 'Intermediate'
  },
  {
    title: 'Advanced Spoken English',
    duration: '3 Months',
    price: '$399',
    features: ['Native-like Fluency', 'Accent Neutralization', 'Public Speaking', 'Critical Thinking'],
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop',
    tag: 'Elite'
  },
  {
    title: 'IELTS Coaching',
    duration: '2 Months',
    price: '$499',
    features: ['Band 8+ Strategies', 'Mock Tests', 'Speaking Evaluation', 'Personalized Feedback'],
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop',
    tag: 'Bestseller'
  },
  {
    title: 'Business English',
    duration: '3 Months',
    price: '$349',
    features: ['Corporate Etiquette', 'Email Writing', 'Negotiation Skills', 'Presentation Mastery'],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop',
    tag: 'Corporate'
  },
  {
    title: 'Personality Development',
    duration: '2 Months',
    price: '$249',
    features: ['Confidence Building', 'Body Language', 'Etiquette Training', 'Goal Setting'],
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=2070&auto=format&fit=crop',
    tag: 'Lifestyle'
  }
]

const Courses = () => {
  return (
    <section className="section-padding bg-slate-50 relative">
      <div className="text-center mb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-block px-4 py-1 bg-accent/10 rounded-full mb-4"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Expert Curated</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-black text-primary mb-6"
        >
          Choose Your <span className="text-accent italic">Linguistic Path.</span>
        </motion.h2>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Tailored learning experiences designed to meet your specific goals, whether you're a student, professional, or lifelong learner.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {courses.map((course, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-xl shadow-primary/5 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500"
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={course.image} 
                alt={course.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">{course.tag}</span>
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center text-white translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center space-x-1">
                  <Star size={16} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-bold">4.9 (2k+)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock size={16} />
                  <span className="text-sm font-bold">{course.duration}</span>
                </div>
              </div>
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-black text-primary mb-6 group-hover:text-accent transition-colors">
                {course.title}
              </h3>
              
              <ul className="space-y-4 mb-8">
                {course.features.map((feature, i) => (
                  <li key={i} className="flex items-center space-x-3 text-slate-500 text-sm">
                    <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                      <Check size={12} />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-8 border-t border-slate-100">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Tuition Fee</span>
                  <span className="text-2xl font-black text-primary">{course.price}</span>
                </div>
                <button className="px-6 py-3 bg-primary text-white rounded-2xl text-sm font-bold hover:bg-accent transition-colors shadow-lg shadow-primary/20">
                  Enroll Now
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Courses
