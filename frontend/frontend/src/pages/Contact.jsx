import React, { useState } from 'react'

const Contact = () => {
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
          <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Get in touch with us to learn more about our programs or to get involved in our mission.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-[#1C1C1C] mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-[#DADADA] rounded-lg focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20 transition-colors duration-200"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-[#DADADA] rounded-lg focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20 transition-colors duration-200"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-[#DADADA] rounded-lg focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20 transition-colors duration-200"
                    placeholder="Enter subject"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-[#DADADA] rounded-lg focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20 transition-colors duration-200 resize-none"
                    placeholder="Enter your message"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0056CC] hover:bg-[#0042A0] text-white py-3 px-6 rounded-lg font-semibold transition-colors duration-200"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-[#1C1C1C] mb-6">Get in Touch</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-[#1C1C1C] mb-4">Office Address</h3>
                  <p className="text-[#5C5C5C] leading-relaxed">
                    18800 Von Karman Ave., Suite A<br />
                    Irvine, CA, 92612, USA
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[#1C1C1C] mb-4">Contact Details</h3>
                  <div className="space-y-3">
                    <p className="text-[#5C5C5C]">
                      <strong>Phone:</strong> +1.714.660.3054
                    </p>
                    <p className="text-[#5C5C5C]">
                      <strong>Email:</strong> info@visionseducation.org
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[#1C1C1C] mb-4">Office Hours</h3>
                  <p className="text-[#5C5C5C] leading-relaxed">
                    Monday - Friday: 9:00 AM - 5:00 PM PST<br />
                    Saturday: 10:00 AM - 2:00 PM PST<br />
                    Sunday: Closed
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[#1C1C1C] mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                    <a href="#" className="text-[#0056CC] hover:text-[#0042A0] transition-colors duration-200">
                      Facebook
                    </a>
                    <a href="#" className="text-[#0056CC] hover:text-[#0042A0] transition-colors duration-200">
                      Twitter
                    </a>
                    <a href="#" className="text-[#0056CC] hover:text-[#0042A0] transition-colors duration-200">
                      Instagram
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
            <h2 className="text-3xl font-bold text-[#1C1C1C] mb-4">Find Us</h2>
            <p className="text-xl text-[#5C5C5C]">
              Visit our office in Irvine, California
            </p>
          </div>
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
              <p className="text-gray-600 text-lg">Interactive Map Coming Soon</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact 