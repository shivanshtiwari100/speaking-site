import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronLeft, CheckCircle2, Award, RefreshCcw } from 'lucide-react'

const questions = [
  {
    id: 1,
    question: "Which of these is a correct sentence?",
    options: [
      "I has a red car.",
      "I have a red car.",
      "I having a red car.",
      "I is have a red car."
    ],
    answer: 1
  },
  {
    id: 2,
    question: "Choose the correct preposition: I am waiting ____ the bus stop.",
    options: ["in", "on", "at", "by"],
    answer: 2
  },
  {
    id: 3,
    question: "Identify the synonym of 'Confident':",
    options: ["Shy", "Assured", "Nervous", "Doubtful"],
    answer: 1
  },
  {
    id: 4,
    question: "What is the past tense of 'Speak'?",
    options: ["Speaked", "Spoke", "Spoken", "Speaking"],
    answer: 1
  },
  {
    id: 5,
    question: "Complete the phrase: 'It's raining cats and ____'",
    options: ["birds", "mice", "dogs", "frogs"],
    answer: 2
  }
]

const LevelTest = () => {
  const [currentStep, setCurrentStep] = useState(0) // 0: Start, 1: Test, 2: Result
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [score, setScore] = useState(0)

  const handleStart = () => setCurrentStep(1)

  const handleOptionSelect = (optionIdx) => {
    setAnswers({ ...answers, [currentQuestion]: optionIdx })
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      calculateResult()
    }
  }

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const calculateResult = () => {
    let finalScore = 0
    questions.forEach((q, idx) => {
      if (answers[idx] === q.answer) {
        finalScore++
      }
    })
    setScore(finalScore)
    setCurrentStep(2)
  }

  const getCEFRLevel = () => {
    const percentage = (score / questions.length) * 100
    if (percentage >= 90) return { level: 'C1/C2', desc: 'Advanced / Native-like' }
    if (percentage >= 70) return { level: 'B2', desc: 'Upper Intermediate' }
    if (percentage >= 50) return { level: 'B1', desc: 'Intermediate' }
    if (percentage >= 30) return { level: 'A2', desc: 'Elementary' }
    return { level: 'A1', desc: 'Beginner' }
  }

  const resetTest = () => {
    setCurrentStep(0)
    setCurrentQuestion(0)
    setAnswers({})
    setScore(0)
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-slate-50 flex items-center justify-center px-6">
      <div className="max-w-3xl w-full">
        <AnimatePresence mode="wait">
          {currentStep === 0 && (
            <motion.div 
              key="start"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-[40px] p-12 text-center shadow-2xl border border-slate-100"
            >
              <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mx-auto mb-8">
                <Brain size={40} />
              </div>
              <h1 className="text-4xl font-display font-black text-slate-900 mb-6">English Proficiency Test</h1>
              <p className="text-slate-500 text-lg mb-10 leading-relaxed">
                Check your English level in 5 minutes with our quick assessment. This will help us recommend the right course for you.
              </p>
              <ul className="text-left max-w-sm mx-auto space-y-4 mb-10">
                <li className="flex items-center space-x-3 text-slate-600">
                  <CheckCircle2 size={20} className="text-green-500" />
                  <span>5 Minutes duration</span>
                </li>
                <li className="flex items-center space-x-3 text-slate-600">
                  <CheckCircle2 size={20} className="text-green-500" />
                  <span>Instant CEFR results</span>
                </li>
                <li className="flex items-center space-x-3 text-slate-600">
                  <CheckCircle2 size={20} className="text-green-500" />
                  <span>Personalized recommendations</span>
                </li>
              </ul>
              <button 
                onClick={handleStart}
                className="w-full py-5 bg-primary text-white rounded-full font-bold text-lg shadow-xl hover:bg-primary-light transition-all flex items-center justify-center space-x-3"
              >
                <span>Start Assessment</span>
                <ChevronRight size={20} />
              </button>
            </motion.div>
          )}

          {currentStep === 1 && (
            <motion.div 
              key="test"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl border border-slate-100"
            >
              {/* Progress Bar */}
              <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold text-primary uppercase tracking-widest">Question {currentQuestion + 1} of {questions.length}</span>
                  <span className="text-sm font-bold text-slate-400">{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-10">
                {questions[currentQuestion].question}
              </h2>

              <div className="grid gap-4 mb-12">
                {questions[currentQuestion].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(idx)}
                    className={`w-full p-6 text-left rounded-2xl border-2 transition-all flex justify-between items-center ${
                      answers[currentQuestion] === idx 
                        ? 'border-primary bg-primary/5 text-primary font-bold' 
                        : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-200'
                    }`}
                  >
                    <span>{option}</span>
                    {answers[currentQuestion] === idx && <CheckCircle2 size={20} />}
                  </button>
                ))}
              </div>

              <div className="flex justify-between">
                <button 
                  onClick={handleBack}
                  disabled={currentQuestion === 0}
                  className={`flex items-center space-x-2 font-bold ${currentQuestion === 0 ? 'text-slate-300' : 'text-slate-500 hover:text-primary'}`}
                >
                  <ChevronLeft size={20} />
                  <span>Back</span>
                </button>
                <button 
                  onClick={handleNext}
                  disabled={answers[currentQuestion] === undefined}
                  className={`px-10 py-4 rounded-full font-bold transition-all flex items-center space-x-2 ${
                    answers[currentQuestion] === undefined 
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                      : 'bg-primary text-white shadow-lg hover:bg-primary-light'
                  }`}
                >
                  <span>{currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}</span>
                  <ChevronRight size={20} />
                </button>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-[40px] p-12 text-center shadow-2xl border border-slate-100"
            >
              <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mx-auto mb-8 relative">
                <Award size={48} />
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-green-500 text-white p-1 rounded-full"
                >
                  <CheckCircle2 size={20} />
                </motion.div>
              </div>
              
              <h2 className="text-3xl font-display font-black text-slate-900 mb-2">Test Completed!</h2>
              <p className="text-slate-500 mb-10">Your English proficiency level is:</p>
              
              <div className="bg-slate-50 rounded-3xl p-10 mb-12 border border-slate-100">
                <div className="text-6xl font-black text-primary mb-4">{getCEFRLevel().level}</div>
                <div className="text-xl font-bold text-slate-700">{getCEFRLevel().desc}</div>
              </div>

              <div className="space-y-4">
                <button className="w-full py-5 bg-primary text-white rounded-full font-bold text-lg shadow-xl hover:bg-primary-light transition-all">
                  Book A Personal Consultant
                </button>
                <button 
                  onClick={resetTest}
                  className="w-full py-5 bg-slate-100 text-slate-600 rounded-full font-bold text-lg hover:bg-slate-200 transition-all flex items-center justify-center space-x-2"
                >
                  <RefreshCcw size={18} />
                  <span>Retake Test</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// Small Brain helper
const Brain = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-1.96-2.44V7.5A2.5 2.5 0 0 1 9.5 2Z"/>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 1.96-2.44V7.5A2.5 2.5 0 0 0 14.5 2Z"/>
  </svg>
)

export default LevelTest
