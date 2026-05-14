import React, { useEffect } from 'react'
import Hero from '../components/Home/Hero'
import WhyChooseUs from '../components/Home/WhyChooseUs'
import Courses from '../components/Home/Courses'
import LevelTest from '../components/Home/LevelTestSection'
import Trainers from '../components/Home/Trainers'
import Testimonials from '../components/Home/Testimonials'
import LearningModes from '../components/Home/LearningModes'
import FAQ from '../components/Home/FAQSection'
import FinalCTA from '../components/Home/FinalCTA'

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Trusted By Branding (Optional, but adds prestige) */}
      <section className="py-12 bg-white border-y border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] mb-10">
            Trusted by students from global institutions
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale transition-all duration-500 hover:opacity-60">
            {['Google', 'Microsoft', 'Stanford', 'Oxford', 'Amazon'].map(brand => (
              <span key={brand} className="text-2xl md:text-3xl font-display font-black text-slate-900 tracking-tighter">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <WhyChooseUs />

      {/* 4. Courses Section */}
      <Courses />

      {/* 5. English Level Test Section */}
      <LevelTest />

      {/* 6. Trainers Section */}
      <Trainers />

      {/* 7. Student Testimonials */}
      <Testimonials />

      {/* 8. Learning Modes Section */}
      <LearningModes />

      {/* 9. FAQ Section */}
      <FAQ />

      {/* 10. Final CTA Section */}
      <FinalCTA />
    </div>
  )
}

export default Home
