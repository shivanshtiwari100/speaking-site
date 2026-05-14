import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Globe, User, Shield } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'About', path: '/about' },
    { name: 'Trainers', path: '/trainers' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <nav 
      className={`fixed w-full z-[100] transition-all duration-500 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] py-3' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-11 h-11 bg-accent rounded-2xl flex items-center justify-center shadow-lg shadow-accent/20 group-hover:rotate-12 transition-transform duration-300">
            <Shield className="text-white fill-white/20" size={24} />
          </div>
          <div className="flex flex-col">
            <span className={`text-xl font-display font-black tracking-tighter leading-none ${scrolled ? 'text-primary' : 'text-slate-900'}`}>
              SPARTANS
            </span>
            <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${scrolled ? 'text-accent' : 'text-slate-600'}`}>
              English Academy
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`text-[13px] uppercase tracking-widest font-bold transition-all duration-300 hover:text-accent relative group ${
                location.pathname === link.path ? 'text-accent' : scrolled ? 'text-slate-600' : 'text-slate-800'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full ${location.pathname === link.path ? 'w-full' : ''}`}></span>
            </Link>
          ))}
          
          <div className="flex items-center space-x-4 pl-4 border-l border-slate-200">
            <Link 
              to="/login" 
              className={`p-2 rounded-full hover:bg-slate-100 transition-colors ${scrolled ? 'text-slate-600' : 'text-slate-800'}`}
            >
              <User size={20} />
            </Link>
            <Link 
              to="/courses" 
              className="px-7 py-3 bg-primary text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:bg-accent hover:shadow-accent/30 transition-all transform hover:-translate-y-1 active:scale-95"
            >
              Book Free Demo
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`lg:hidden p-2 rounded-xl ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden fixed inset-0 top-[70px] bg-white z-50 overflow-hidden"
          >
            <div className="px-6 py-12 flex flex-col space-y-8 items-center text-center">
              {navLinks.map((link, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={link.name}
                >
                  <Link 
                    to={link.path}
                    className="text-3xl font-display font-bold text-slate-900"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="pt-10 w-full flex flex-col space-y-4"
              >
                <Link 
                  to="/login" 
                  className="w-full py-5 border-2 border-slate-100 text-slate-900 rounded-2xl font-bold"
                  onClick={() => setIsOpen(false)}
                >
                  Student Login
                </Link>
                <Link 
                  to="/courses" 
                  className="w-full py-5 bg-accent text-white rounded-2xl font-bold shadow-lg shadow-accent/30"
                  onClick={() => setIsOpen(false)}
                >
                  Book Free Demo
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
