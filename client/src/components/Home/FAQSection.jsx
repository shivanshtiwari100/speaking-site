import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, HelpCircle } from 'lucide-react'

const faqs = [
  {
    question: "Is this academy suitable for complete beginners?",
    answer: "Absolutely! We have a dedicated 'Beginner English' course designed specifically for those starting from scratch. Our trainers use visual aids and simple conversation techniques to build your foundation."
  },
  {
    question: "What is the duration of most courses?",
    answer: "Most of our core modules range from 2 to 4 months, depending on the intensity and level. We also offer fast-track 1-month crash courses for IELTS and Interview Prep."
  },
  {
    question: "Do you provide certificates after completion?",
    answer: "Yes, all students receive a prestigious 'Spartans Certificate of Excellence' upon successful completion of their course and final assessment."
  },
  {
    question: "Can I switch between online and offline modes?",
    answer: "Yes, our 'Hybrid Learning' model allows you to transition between modes with prior notice, ensuring your learning never stops regardless of your circumstances."
  },
  {
    question: "How do I book a free demo session?",
    answer: "You can click on any 'Book Free Demo' button on the website, fill in your details, and our counselor will call you back to schedule a convenient time."
  }
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section-padding bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-200 rounded-full mb-6"
          >
            <HelpCircle size={14} className="text-slate-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Have Questions?</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-primary"
          >
            Frequently Asked <span className="text-accent italic">Queries.</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-3xl border transition-all duration-500 overflow-hidden ${
                openIndex === idx 
                  ? 'bg-white border-accent shadow-2xl shadow-primary/5' 
                  : 'bg-white border-slate-100 hover:border-slate-200'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                className="w-full px-8 py-7 flex items-center justify-between text-left"
              >
                <span className={`text-lg font-black tracking-tight ${openIndex === idx ? 'text-accent' : 'text-primary'}`}>
                  {faq.question}
                </span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${
                  openIndex === idx ? 'bg-accent text-white rotate-180' : 'bg-slate-100 text-slate-500'
                }`}>
                  {openIndex === idx ? <Minus size={18} /> : <Plus size={18} />}
                </div>
              </button>

              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-8 pt-0 text-slate-500 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
