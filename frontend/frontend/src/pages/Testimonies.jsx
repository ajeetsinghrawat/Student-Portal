import React from 'react'

const Testimonies = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Parent",
      location: "India",
      quote: "Visions Global Empowerment has transformed my daughter's educational journey. The India University Scholars Initiative gave her the opportunity to pursue higher education when we thought it was impossible. The support they provide goes beyond just financial aid - they truly care about each student's success.",
      rating: 5,
      image: "👩‍👧"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Teacher",
      location: "Nicaragua",
      quote: "The e-learning tools provided by Visions work perfectly even in our rural school with limited internet connectivity. The students are more engaged and the teachers have better resources to deliver quality education. It's amazing how they've adapted technology for low-resource environments.",
      rating: 5,
      image: "👨‍🏫"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      role: "Community Partner",
      location: "Sri Lanka",
      quote: "Their leadership programs are creating real change in our communities. The impact is measurable and lasting. I've seen young people who were once shy and uncertain become confident leaders who are now giving back to their communities.",
      rating: 5,
      image: "👩‍⚕️"
    },
    {
      id: 4,
      name: "Aisha Patel",
      role: "Student",
      location: "India",
      quote: "Being part of the India University Scholars Initiative changed my life. I come from a small village where girls rarely get to go to college. Now I'm studying computer science and I want to help other girls like me achieve their dreams.",
      rating: 5,
      image: "👩‍🎓"
    },
    {
      id: 5,
      name: "Carlos Mendez",
      role: "Volunteer",
      location: "Nicaragua",
      quote: "I've been volunteering with Visions for three years now, and the transformation I've seen in the students at Escuela Vera Angelita is incredible. The girls are not just getting an education, they're becoming empowered leaders who will change their communities.",
      rating: 5,
      image: "👨‍💼"
    },
    {
      id: 6,
      name: "Priya Sharma",
      role: "Alumni",
      location: "India",
      quote: "I graduated from the India University Scholars Initiative five years ago. Today, I'm working as a software engineer and mentoring other young women from rural areas. Visions didn't just help me get an education - they helped me find my voice and my purpose.",
      rating: 5,
      image: "👩‍💻"
    }
  ]

  const impactStats = [
    { number: "5000+", label: "Students Impacted", icon: "👥" },
    { number: "250+", label: "Scholarships Awarded", icon: "🎓" },
    { number: "1000+", label: "Volunteers Engaged", icon: "🤝" },
    { number: "50+", label: "Communities Served", icon: "🌍" }
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Testimonies</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Hear from our students, parents, teachers, and community partners about the real impact 
            of our programs on their lives and communities.
          </p>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">Our Impact in Numbers</h2>
            <p className="text-xl text-[#5C5C5C]">
              The real measure of our success is in the lives we've touched.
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
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">Stories of Transformation</h2>
            <p className="text-xl text-[#5C5C5C] max-w-3xl mx-auto">
              Every number represents a life changed, a dream realized, and a community strengthened.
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
            Be Part of the Story
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join us in creating more success stories. Your support helps us continue our mission 
            of empowering communities through education and technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#F9A825] hover:bg-[#F57F17] text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              Donate Now
            </button>
            <button className="bg-white text-[#0056CC] hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              Get Involved
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Testimonies