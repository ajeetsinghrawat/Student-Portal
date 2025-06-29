import React from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const handleEducatorClick = () => {
    navigate('/login?role=educator')
  }

  const handleStudentClick = () => {
    navigate('/login?role=student')
  }

  const corePrograms = [
    {
      id: 1,
      icon: '📚',
      title: t('programs.learning.title'),
      description: t('programs.learning.description')
    },
    {
      id: 2,
      icon: '🎓',
      title: t('programs.higher.title'),
      description: t('programs.higher.description')
    },
    {
      id: 3,
      icon: '💻',
      title: t('programs.technology.title'),
      description: t('programs.technology.description')
    },
    {
      id: 4,
      icon: '🏘️',
      title: t('programs.community.title'),
      description: t('programs.community.description')
    }
  ]

  const featuredInitiatives = [
    {
      id: 1,
      title: t('initiatives.scholars.title'),
      description: t('initiatives.scholars.description'),
      image: "🎓",
      link: "/programs/scholars"
    },
    {
      id: 2,
      title: t('initiatives.dream.title'),
      description: t('initiatives.dream.description'),
      image: "📖",
      link: "/programs/dream"
    },
    {
      id: 3,
      title: t('initiatives.gallery.title'),
      description: t('initiatives.gallery.description'),
      image: "📸",
      link: "/gallery"
    }
  ]

  const impactStats = [
    {
      id: 1,
      number: "500+",
      label: t('impact.students')
    },
    {
      id: 2,
      number: "25+",
      label: t('impact.villages')
    },
    {
      id: 3,
      number: "15+",
      label: t('impact.years')
    },
    {
      id: 4,
      number: "95%",
      label: t('impact.success')
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            {t('hero.title')}
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            {t('hero.subtitle')}
          </p>
          
          {/* Main Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={handleEducatorClick}
              className="bg-[#F9A825] hover:bg-[#F57F17] text-white px-8 py-4 rounded-lg text-xl font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              {t('hero.educator')}
            </button>
            <button 
              onClick={handleStudentClick}
              className="bg-[#0056CC] hover:bg-[#0042A0] text-white px-8 py-4 rounded-lg text-xl font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              {t('hero.student')}
            </button>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-[#1C1C1C] mb-6">
            {t('mission.title')}
          </h2>
          <p className="text-xl text-[#5C5C5C] max-w-4xl mx-auto leading-relaxed">
            {t('mission.description')}
          </p>
          <div className="mt-8 text-2xl font-bold text-[#0056CC]">
            {t('mission.focus')}
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">
              {t('impact.title')}
            </h2>
            <p className="text-xl text-[#5C5C5C] max-w-3xl mx-auto">
              {t('impact.subtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat) => (
              <div key={stat.id} className="bg-white border border-[#E0E0E0] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 text-center">
                <div className="text-4xl font-bold text-[#0056CC] mb-2">
                  {stat.number}
                </div>
                <div className="text-lg text-[#5C5C5C] font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Programs Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">
              {t('programs.title')}
            </h2>
            <p className="text-xl text-[#5C5C5C] max-w-3xl mx-auto">
              {t('programs.subtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {corePrograms.map((program) => (
              <div key={program.id} className="bg-white border border-[#E0E0E0] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="w-16 h-16 bg-[#F5F5F5] rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="text-3xl">{program.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-[#1C1C1C] mb-3 text-center">
                  {program.title}
                </h3>
                <p className="text-[#5C5C5C] leading-relaxed text-center">
                  {program.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Initiatives */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">
              {t('initiatives.title')}
            </h2>
            <p className="text-xl text-[#5C5C5C]">
              {t('initiatives.subtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredInitiatives.map((initiative) => (
              <div key={initiative.id} className="bg-white border border-[#E0E0E0] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="text-4xl mb-4 text-center">{initiative.image}</div>
                <h3 className="text-xl font-semibold text-[#1C1C1C] mb-3">
                  {initiative.title}
                </h3>
                <p className="text-[#5C5C5C] mb-4 leading-relaxed">
                  {initiative.description}
                </p>
                <button className="w-full bg-[#0056CC] hover:bg-[#0042A0] text-white px-4 py-2 rounded-md font-medium transition-colors duration-200">
                  {t('initiatives.learnMore')}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* University Scholars Initiative Highlight */}
      <section className="py-16 px-4 bg-[#0056CC] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            {t('scholars.highlight.title')}
          </h2>
          <p className="text-xl mb-8 opacity-90 leading-relaxed">
            {t('scholars.highlight.description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#F9A825] hover:bg-[#F57F17] text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              {t('scholars.highlight.sponsor')}
            </button>
            <button className="bg-white text-[#0056CC] hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              {t('scholars.highlight.learnMore')}
            </button>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <blockquote className="text-3xl font-bold text-[#1C1C1C] mb-4 italic">
            "{t('quote.text')}"
          </blockquote>
          <cite className="text-lg text-[#5C5C5C]">
            {t('quote.author')}
          </cite>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-[#0056CC]">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            {t('cta.title')}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {t('cta.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#F9A825] hover:bg-[#F57F17] text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              {t('cta.donate')}
            </button>
            <button className="bg-white text-[#0056CC] hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              {t('cta.contact')}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home