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

  const features = [
    {
      id: 1,
      icon: '👥',
      title: t('programs.leadership.title'),
      description: t('programs.leadership.description')
    },
    {
      id: 2,
      icon: '💻',
      title: t('programs.elearning.title'),
      description: t('programs.elearning.description')
    },
    {
      id: 3,
      icon: '🤟',
      title: t('programs.deaf.title'),
      description: t('programs.deaf.description')
    },
    {
      id: 4,
      icon: '🎯',
      title: t('programs.youth.title'),
      description: t('programs.youth.description')
    }
  ]

  const programs = [
    {
      id: 1,
      title: t('featured.india.title'),
      description: t('featured.india.description'),
      image: "📚",
      link: "/programs/india-scholars"
    },
    {
      id: 2,
      title: t('featured.vera.title'),
      description: t('featured.vera.description'),
      image: "🏫",
      link: "/programs/vera-angelita"
    },
    {
      id: 3,
      title: t('featured.stemm.title'),
      description: t('featured.stemm.description'),
      image: "🔬",
      link: "/programs/stemm"
    }
  ]

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Parent",
      quote: "Visions Global Empowerment has transformed my daughter's educational journey. The support they provide is incredible!",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Teacher",
      quote: "The e-learning tools work perfectly even in our rural school with limited internet connectivity.",
      rating: 5
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      role: "Community Partner",
      quote: "Their leadership programs are creating real change in our communities. The impact is measurable and lasting.",
      rating: 5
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
          <p className="text-xl text-[#5C5C5C] max-w-3xl mx-auto leading-relaxed">
            {t('mission.description')}
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-gray-50">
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
            {features.map((feature) => (
              <div key={feature.id} className="bg-white border border-[#E0E0E0] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="w-16 h-16 bg-[#F5F5F5] rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="text-3xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-[#1C1C1C] mb-3 text-center">
                  {feature.title}
                </h3>
                <p className="text-[#5C5C5C] leading-relaxed text-center">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">
              {t('featured.title')}
            </h2>
            <p className="text-xl text-[#5C5C5C]">
              {t('featured.subtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program) => (
              <div key={program.id} className="bg-white border border-[#E0E0E0] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="text-4xl mb-4 text-center">{program.image}</div>
                <h3 className="text-xl font-semibold text-[#1C1C1C] mb-3">
                  {program.title}
                </h3>
                <p className="text-[#5C5C5C] mb-4 leading-relaxed">
                  {program.description}
                </p>
                <button className="w-full bg-[#0056CC] hover:bg-[#0042A0] text-white px-4 py-2 rounded-md font-medium transition-colors duration-200">
                  {t('featured.learnMore')}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">
              {t('testimonials.title')}
            </h2>
            <p className="text-xl text-[#5C5C5C]">
              {t('testimonials.subtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-[#0056CC] text-xl">★</span>
                  ))}
                </div>
                <p className="text-[#3A3A3A] mb-4 italic">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-semibold text-[#1C1C1C]">{testimonial.name}</p>
                  <p className="text-[#5C5C5C]">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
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