import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, MessageSquare, Send, Clock } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const Contact = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left: Contact Info */}
          <div>
            <SectionHeading 
              subtitle="Get in touch"
              title="We're Here to Help You Succeed"
              description="Have questions about our courses or need a personalized learning plan? Our expert consultants are ready to assist you."
            />

            <div className="space-y-8 mb-12">
              {[
                { icon: <Phone />, title: 'Call Us', detail: '+1 (234) 567-890', desc: 'Mon-Fri from 9am to 6pm.' },
                { icon: <Mail />, title: 'Email Us', detail: 'hello@fluentrise.com', desc: 'Our team will reply within 24h.' },
                { icon: <MapPin />, title: 'Visit Us', detail: '123 Education Lane, NY', desc: 'Come say hello at our office.' },
                { icon: <MessageSquare />, title: 'Chat Support', detail: 'WhatsApp Business', desc: 'Instant support for your queries.' },
              ].map((item, i) => (
                <div key={i} className="flex space-x-6">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-primary shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
                    <div className="text-primary font-bold">{item.detail}</div>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Business Hours */}
            <div className="p-8 bg-primary/5 border border-primary/10 rounded-[32px]">
              <div className="flex items-center space-x-3 mb-4 text-primary">
                <Clock size={20} />
                <h4 className="font-bold">Business Hours</h4>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex justify-between"><span>Monday - Friday:</span> <span className="font-bold">9:00 AM - 8:00 PM</span></li>
                <li className="flex justify-between"><span>Saturday:</span> <span className="font-bold">10:00 AM - 4:00 PM</span></li>
                <li className="flex justify-between"><span>Sunday:</span> <span className="font-bold text-red-500">Closed</span></li>
              </ul>
            </div>
          </div>

          {/* Right: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-10 md:p-12 rounded-[40px] shadow-2xl border border-slate-100 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-primary" />
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Send us a Message</h3>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Interested Course</label>
                <select className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all">
                  <option>Select a course</option>
                  <option>Spoken English</option>
                  <option>IELTS Coaching</option>
                  <option>Business English</option>
                  <option>Kids Program</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Your Message</label>
                <textarea 
                  rows="5"
                  placeholder="How can we help you?"
                  className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                ></textarea>
              </div>

              <button className="w-full py-5 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl hover:bg-primary-light transition-all flex items-center justify-center space-x-3 group">
                <span>Send Message</span>
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Map Section */}
      <section className="mt-24 h-[400px] bg-slate-200 grayscale contrast-125">
        {/* In a real app, I'd use an iframe or Google Maps API here */}
        <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold italic">
          [Interactive Google Map Integration]
        </div>
      </section>
    </div>
  )
}

export default Contact
