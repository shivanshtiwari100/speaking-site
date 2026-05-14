import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Shield } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px] -z-0" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-[100px] -z-0" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-8 group">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-accent/20 group-hover:rotate-12 transition-transform duration-300">
                <Shield className="text-white fill-white/20" size={22} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-display font-black text-white tracking-tighter leading-none">
                  SPARTANS
                </span>
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-accent">
                  English Academy
                </span>
              </div>
            </Link>
            <p className="text-slate-400 mb-8 leading-relaxed text-sm">
              Empowering students worldwide to achieve linguistic excellence through innovative teaching methods and expert mentorship. Join the elite community of confident English speakers.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 group">
                  <Icon size={18} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8">Navigation</h4>
            <ul className="space-y-4 text-sm">
              {['Home', 'Courses', 'About Us', 'Trainers', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to="#" className="hover:text-accent transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-2 h-0.5 bg-accent mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8">Our Courses</h4>
            <ul className="space-y-4 text-sm">
              {['Beginner English', 'Intermediate English', 'Advanced Spoken', 'IELTS Coaching', 'Business English', 'Personality Dev'].map((item) => (
                <li key={item}>
                  <Link to="#" className="hover:text-accent transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8">Contact Us</h4>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start space-x-4">
                <div className="p-2 bg-white/5 rounded-lg">
                  <MapPin size={18} className="text-accent shrink-0" />
                </div>
                <span className="leading-relaxed">Spartans Elite Building, Education Hub, New Delhi, India 110001</span>
              </li>
              <li className="flex items-center space-x-4">
                <div className="p-2 bg-white/5 rounded-lg">
                  <Phone size={18} className="text-accent shrink-0" />
                </div>
                <span>+91 (987) 654-3210</span>
              </li>
              <li className="flex items-center space-x-4">
                <div className="p-2 bg-white/5 rounded-lg">
                  <Mail size={18} className="text-accent shrink-0" />
                </div>
                <span>admissions@spartansenglish.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[12px] text-slate-500 font-medium tracking-wide">
          <p>© 2026 Spartans English Academy. Designed for excellence.</p>
          <div className="flex space-x-8 mt-6 md:mt-0 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
