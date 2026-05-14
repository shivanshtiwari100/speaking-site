import React from 'react'

const SectionHeading = ({ subtitle, title, description, center = false }) => {
  return (
    <div className={`mb-16 ${center ? 'text-center max-w-2xl mx-auto' : 'max-w-xl'}`}>
      <span className="text-primary font-bold uppercase tracking-widest text-xs mb-3 block">
        {subtitle}
      </span>
      <h2 className="text-3xl md:text-5xl font-display font-extrabold text-slate-900 leading-tight mb-6">
        {title}
      </h2>
      {description && (
        <p className="text-slate-600 text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
