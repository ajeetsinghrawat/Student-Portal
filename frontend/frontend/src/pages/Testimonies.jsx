import React from 'react'
import { useTranslation } from 'react-i18next'

const Testimonies = () => {
  const { t } = useTranslation()
  
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Former University Scholar",
      location: "Tiruchirappalli, Tamil Nadu",
      quote: "I came from a poor, rural, lower caste family where girls rarely went to college. Visions India's University Scholars Initiative gave me a full scholarship to study computer science. Today, I'm working as a software engineer at a top IT company in Chennai, earning ₹8 lakhs per year. I'm also mentoring 5 other girls from my village to pursue higher education.",
      rating: 5,
      image: "👩‍💻",
      before: "Rural village girl with no hope of college",
      after: "Software Engineer at top IT company"
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      role: "Technology Program Graduate",
      location: "K.K. Nagar, Trichy",
      quote: "I was working as a daily wage laborer earning ₹300 per day. Visions India's Technology Program taught me coding and digital skills. Now I'm a web developer at a startup in Bangalore, earning ₹6 lakhs annually. I've also started my own small web development business and hired 3 other students from the program.",
      rating: 5,
      image: "👨‍💻",
      before: "Daily wage laborer earning ₹300/day",
      after: "Web Developer earning ₹6 lakhs/year"
    },
    {
      id: 3,
      name: "Aisha Begum",
      role: "Learning & Empowerment Graduate",
      location: "Rural Tamil Nadu",
      quote: "I was extremely shy and couldn't speak in front of people. The Learning & Empowerment Program helped me develop confidence and leadership skills. Today, I'm working as a community health worker, educating women in 15 villages about healthcare. I earn ₹25,000 per month and have helped over 500 families access better healthcare.",
      rating: 5,
      image: "👩‍⚕️",
      before: "Shy girl afraid to speak",
      after: "Community Health Worker helping 500+ families"
    },
    {
      id: 4,
      name: "Lakshmi Devi",
      role: "Higher Education Support Graduate",
      location: "Tiruchirappalli",
      quote: "I was about to drop out of college due to financial difficulties. Visions India's Higher Education Support program helped me complete my social work degree. Now I'm working as a social worker at an NGO, helping underprivileged children access education. I earn ₹35,000 per month and have helped 200+ children get back to school.",
      rating: 5,
      image: "👩‍💼",
      before: "Student about to drop out",
      after: "Social Worker helping 200+ children"
    },
    {
      id: 5,
      name: "Senthil Kumar",
      role: "Technology Program Graduate",
      location: "Kalvarayan Hills",
      quote: "I had never touched a computer before joining Visions India's Technology Program. They taught me everything from basic computer skills to advanced programming. Today, I'm working as a mobile app developer, earning ₹7 lakhs per year. I've developed apps that help farmers in my village access better agricultural information.",
      rating: 5,
      image: "📱",
      before: "Never touched a computer",
      after: "Mobile App Developer earning ₹7 lakhs/year"
    },
    {
      id: 6,
      name: "Meera Patel",
      role: "University Scholar",
      location: "Rural Tamil Nadu",
      quote: "I was the first girl in my village to go to college, thanks to Visions India's University Scholars Initiative. I studied engineering and now work as a civil engineer, earning ₹6.5 lakhs per year. I'm building roads and bridges in rural areas, helping connect my village to better opportunities. I've also started a scholarship fund to help other girls from my community.",
      rating: 5,
      image: "👷‍♀️",
      before: "First girl in village to go to college",
      after: "Civil Engineer building rural infrastructure"
    }
  ]

  const impactStats = [
    { number: "1000+", label: "Students Transformed", icon: "👥" },
    { number: "50+", label: "University Scholars", icon: "🎓" },
    { number: "₹5Cr+", label: "Total Earnings Generated", icon: "💰" },
    { number: "200+", label: "Jobs Created", icon: "💼" }
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">{t('testimonies.hero.title')}</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            {t('testimonies.hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">{t('testimonies.stats.title')}</h2>
            <p className="text-xl text-[#5C5C5C]">
              {t('testimonies.stats.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[#F5F5F5] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">{stat.icon}</span>
                </div>
                <div className="text-3xl font-bold text-[#1C1C1C] mb-2">{stat.number}</div>
                <div className="text-[#5C5C5C]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">{t('testimonies.stories.title')}</h2>
            <p className="text-xl text-[#5C5C5C] max-w-3xl mx-auto">
              {t('testimonies.stories.subtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-4">{testimonial.image}</div>
                  <div>
                    <h3 className="font-semibold text-[#1C1C1C]">{testimonial.name}</h3>
                    <p className="text-[#5C5C5C] text-sm">{testimonial.role}</p>
                    <p className="text-[#0056CC] text-sm">{testimonial.location}</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs text-[#5C5C5C] mb-2">
                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded">Before</span>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded">After</span>
                  </div>
                  <div className="text-xs text-[#5C5C5C]">
                    <p><strong>Before:</strong> {testimonial.before}</p>
                    <p><strong>Now:</strong> {testimonial.after}</p>
                  </div>
                </div>
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-[#0056CC] text-lg">★</span>
                  ))}
                </div>
                
                <p className="text-[#3A3A3A] italic leading-relaxed">
                  "{testimonial.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-[#0056CC]">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            {t('testimonies.cta.title')}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {t('testimonies.cta.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#F9A825] hover:bg-[#F57F17] text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              {t('testimonies.cta.sponsor')}
            </button>
            <button className="bg-white text-[#0056CC] hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              {t('testimonies.cta.support')}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Testimonies