import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

const Contact = () => {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">{t('contact.hero.title')}</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            {t('contact.hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-[#1C1C1C] mb-6">{t('contact.form.title')}</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                    {t('contact.form.name')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-[#DADADA] rounded-lg focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20 transition-colors duration-200"
                    placeholder={t('contact.form.name.placeholder')}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                    {t('contact.form.email')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-[#DADADA] rounded-lg focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20 transition-colors duration-200"
                    placeholder={t('contact.form.email.placeholder')}
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                    {t('contact.form.subject')}
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-[#DADADA] rounded-lg focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20 transition-colors duration-200"
                    placeholder={t('contact.form.subject.placeholder')}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-[#DADADA] rounded-lg focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20 transition-colors duration-200 resize-none"
                    placeholder={t('contact.form.message.placeholder')}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0056CC] hover:bg-[#0042A0] text-white py-3 px-6 rounded-lg font-semibold transition-colors duration-200"
                >
                  {t('contact.form.submit')}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-[#1C1C1C] mb-6">{t('contact.info.title')}</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-[#1C1C1C] mb-4">{t('contact.info.address.title')}</h3>
                  <p className="text-[#5C5C5C] leading-relaxed">
                    Visions Global Empowerment India<br />
                    27, Wireless Road<br />
                    Kurunji Nagar West, K.K. Nagar<br />
                    Tiruchirappalli, Tamil Nadu 620 021<br />
                    India
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[#1C1C1C] mb-4">{t('contact.info.details.title')}</h3>
                  <div className="space-y-3">
                    <p className="text-[#5C5C5C]">
                      <strong>Phone:</strong> +91-XXXXXXXXXX
                    </p>
                    <p className="text-[#5C5C5C]">
                      <strong>Email:</strong> info@visionsindia.org
                    </p>
                    <p className="text-[#5C5C5C]">
                      <strong>Website:</strong> www.visionsindia.org
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[#1C1C1C] mb-4">{t('contact.info.hours.title')}</h3>
                  <p className="text-[#5C5C5C] leading-relaxed">
                    Monday - Friday: 9:00 AM - 6:00 PM IST<br />
                    Saturday: 10:00 AM - 2:00 PM IST<br />
                    Sunday: Closed
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[#1C1C1C] mb-4">{t('contact.info.follow.title')}</h3>
                  <div className="flex space-x-4">
                    <a href="https://www.facebook.com/visionsglobalempowermentindia/" target="_blank" rel="noopener noreferrer" className="text-[#0056CC] hover:text-[#0042A0] transition-colors duration-200">
                      Facebook
                    </a>
                    <a href="https://www.linkedin.com/company/visions-global-empowerment-india/" target="_blank" rel="noopener noreferrer" className="text-[#0056CC] hover:text-[#0042A0] transition-colors duration-200">
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-[#1C1C1C] mb-4">{t('contact.map.title')}</h2>
            <p className="text-xl text-[#5C5C5C]">
              {t('contact.map.subtitle')}
            </p>
          </div>
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <div className="h-96 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.753509!2d78.694866!3d10.753509!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ1JzEyLjYiTiA3OMKwNDEnNDEuNSJF!5e0!3m2!1sen!2sin!4v1640995200000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Visions Global Empowerment India Location"
              ></iframe>
            </div>
            <div className="mt-4 text-center">
              <a
                href="https://www.google.com/maps?sll=10.753509,78.694866&q=27,+Wireless+Road,+Kurunji+Nagar+West,+K.K.+Nagar+Trichy,+Tamil+Nadu+-+620+021,+India&z=4"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-[#0056CC] hover:bg-[#0042A0] text-white rounded-lg font-medium transition-colors duration-200"
              >
                <span className="mr-2">📍</span>
                {t('contact.map.button')}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact 