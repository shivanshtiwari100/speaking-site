import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, ChevronDown } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import CourseCard from '../components/CourseCard'

const coursesData = [
  { id: 1, title: 'Beginner Spoken English', level: 'Beginner', category: 'General', duration: '3 Months', price: '149', description: 'Master the basics of English grammar and everyday conversation.', image: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Intermediate Fluency', level: 'Intermediate', category: 'General', duration: '4 Months', price: '199', description: 'Take your speaking skills to the next level with advanced vocabulary.', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'Advanced Public Speaking', level: 'Advanced', category: 'Professional', duration: '2 Months', price: '249', description: 'Command any room with powerful public speaking and presentation skills.', image: 'https://images.unsplash.com/photo-1475721027785-f74dea327912?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'IELTS Intensive Prep', level: 'Advanced', category: 'IELTS', duration: '2 Months', price: '299', description: 'Everything you need to score Band 8.0+ in your IELTS examination.', image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800' },
  { id: 5, title: 'Business English Elite', level: 'Intermediate', category: 'Business', duration: '3 Months', price: '279', description: 'Professional communication for corporate success and international business.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800' },
  { id: 6, title: 'Corporate Soft Skills', level: 'Beginner', category: 'Business', duration: '2 Months', price: '189', description: 'Enhance your career with essential soft skills and personality development.', image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800' },
]

const Courses = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const categories = ['All', 'General', 'IELTS', 'Business', 'Professional']

  const filteredCourses = coursesData.filter(course => {
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen pt-32 pb-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading 
          subtitle="Explore our catalog"
          title="Find the Perfect Course for Your Goals"
          description="We offer a wide range of programs tailored to your specific needs, from absolute beginners to advanced speakers."
        />

        {/* Filters & Search */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 mb-16">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  activeCategory === cat 
                    ? 'bg-primary text-white shadow-lg' 
                    : 'bg-white text-slate-500 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-4 rounded-full border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <motion.div
                key={course.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
                <Filter size={40} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">No courses found</h3>
              <p className="text-slate-500">Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Courses
