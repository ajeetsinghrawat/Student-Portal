import React from 'react'
import { useTranslation } from 'react-i18next'

const AboutUs = () => {
  const { t } = useTranslation()
  
  const coreValues = [
    t('about.values.value1'),
    t('about.values.value2'),
    t('about.values.value3'),
    t('about.values.value4'),
    t('about.values.value5'),
    t('about.values.value6'),
    t('about.values.value7'),
    t('about.values.value8'),
    t('about.values.value9'),
    t('about.values.value10'),
    t('about.values.value11'),
    t('about.values.value12'),
    t('about.values.value13'),
    t('about.values.value14'),
    t('about.values.value15')
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">{t('about.hero.title')}</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90 mb-4">
            {t('about.hero.pillars')}
          </p>
          <p className="text-lg max-w-4xl mx-auto opacity-90">
            {t('about.hero.description')}
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-6">{t('about.mission.title')}</h2>
            <div className="max-w-4xl mx-auto space-y-4">
              <p className="text-lg text-[#5C5C5C] leading-relaxed">
                • {t('about.mission.point1')}
              </p>
              <p className="text-lg text-[#5C5C5C] leading-relaxed">
                • {t('about.mission.point2')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Where We Work Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-6">{t('about.where.title')}</h2>
            <p className="text-xl text-[#5C5C5C] max-w-3xl mx-auto">
              {t('about.where.description')}
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">{t('about.values.title')}</h2>
            <p className="text-xl text-[#5C5C5C] max-w-3xl mx-auto mb-8">
              {t('about.values.subtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {coreValues.map((value, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 border-l-4 border-blue-500">
                <p className="text-[#5C5C5C] leading-relaxed">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="max-w-4xl mx-auto text-center">
          <blockquote className="text-2xl italic text-[#1C1C1C] mb-4">
            "{t('about.quote.text')}"
          </blockquote>
          <p className="text-lg text-[#5C5C5C] font-semibold">
            — {t('about.quote.author')}
          </p>
        </div>
      </section>

      {/* Inspiration Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-6">{t('about.inspiration.title')}</h2>
            <p className="text-lg text-[#5C5C5C] max-w-4xl mx-auto leading-relaxed">
              {t('about.inspiration.description')}
            </p>
            <div className="mt-8 p-6 bg-gray-50 rounded-lg max-w-2xl mx-auto">
              <p className="text-xl italic text-[#1C1C1C]">
                "{t('about.inspiration.quote')}"
              </p>
              <p className="text-[#5C5C5C] mt-2">— {t('about.inspiration.author')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs 