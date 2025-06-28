import React from 'react'

const AboutUs = () => {
  const coreValues = [
    "We believe in the power of education and the right of every person to receive a high quality education.",
    "We believe in creating meaningful educational opportunities for youth and adults to learn, develop important skills, and create a brighter future for themselves.",
    "We believe in the equality of persons and the equal treatment of all persons regardless of religion, ethnicity, race, gender, socioeconomic status, caste, physical ability, education, or any other factor.",
    "We believe that all lives hold equal value.",
    "We believe that children belong in the classroom and not in the workplace.",
    "We believe that each person has the right to determine their own destiny and to make decisions that directly impact their own lives.",
    "We believe that intolerance, intimidation, and bullying have no role or purpose in our society.",
    "We believe in non-violence and stand firmly against domestic abuse, child abuse, and other forms of violence, especially against women.",
    "We believe in honesty, transparency, and accountability.",
    "We believe that actions speak louder than words.",
    "We believe that all persons have a responsibility to act ethically and to treat others in a manner that reflects how they wish to be treated in return.",
    "We believe that respect is earned not demanded.",
    "We believe in the potential and the ability of all persons to make a positive difference in their own lives and on behalf of their communities and world-at-large.",
    "We believe in compassion & service, and in working alongside communities as partners and equals to create positive change and respond to ongoing challenges.",
    "We believe that all people are born with inherent and inalienable human rights, and that we all have a responsibility to protect and ensure these rights are respected."
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Visions Global Empowerment India</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90 mb-4">
            EDUCATION • TECHNOLOGY • LEADERSHIP • HEALTH
          </p>
          <p className="text-lg max-w-4xl mx-auto opacity-90">
            Visions Global Empowerment – India ("Visions India") is an independent nonprofit organization incorporated under the Trust Act of India (Registration # 65/16) and the Foreign Contribution Regulation Act (FCRA # 076040441).
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-6">Our Mission</h2>
            <div className="max-w-4xl mx-auto space-y-4">
              <p className="text-lg text-[#5C5C5C] leading-relaxed">
                • To enable social change through education, technology, leadership and health for youth and communities affected by poverty, disability, gender / caste discrimination, and other hardship; and
              </p>
              <p className="text-lg text-[#5C5C5C] leading-relaxed">
                • To promote thoughtful and sustainable community development that promotes the wellbeing of all persons and helps to promote a thriving and robust civil society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Where We Work Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-6">Where We Work</h2>
            <p className="text-xl text-[#5C5C5C] max-w-3xl mx-auto">
              Visions India currently has operations in communities throughout Tamil Nadu and supports university students on scholarship at universities throughout India.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">Our Core Values & Beliefs</h2>
            <p className="text-xl text-[#5C5C5C] max-w-3xl mx-auto mb-8">
              The principles that guide our work and shape our impact in communities across India.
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
            "One should be a model to children. I have learned how to mold children through games and about what the best qualities of leadership entail – to act morally, to achieve excellence, and to endeavor to set an example for others."
          </blockquote>
          <p className="text-lg text-[#5C5C5C] font-semibold">
            — Visions India Community Worker
          </p>
        </div>
      </section>

      {/* Inspiration Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-6">Our Inspiration</h2>
            <p className="text-lg text-[#5C5C5C] max-w-4xl mx-auto leading-relaxed">
              Inspired by the ongoing educational development work of Visions Global Empowerment (USA), which has been active in India since 2008, Visions India seeks to continue the tradition of implementing meaningful education and community development projects in India for under-served populations.
            </p>
            <div className="mt-8 p-6 bg-gray-50 rounded-lg max-w-2xl mx-auto">
              <p className="text-xl italic text-[#1C1C1C]">
                "The great aim of education is not knowledge but action."
              </p>
              <p className="text-[#5C5C5C] mt-2">— Herbert Spencer</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs 