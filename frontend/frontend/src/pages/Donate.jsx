import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

const Donate = () => {
  const { t } = useTranslation()
  const [donationAmount, setDonationAmount] = useState('')
  const [customAmount, setCustomAmount] = useState('')
  const [selectedProgram, setSelectedProgram] = useState('india-scholars')
  const [donationMethod, setDonationMethod] = useState('upi')
  const [currency, setCurrency] = useState('INR')

  const donationOptions = [
    { value: '500', label: t('donate.amount.500') },
    { value: '1000', label: t('donate.amount.1000') },
    { value: '2500', label: t('donate.amount.2500') },
    { value: '5000', label: t('donate.amount.5000') },
    { value: '10000', label: t('donate.amount.10000') },
    { value: 'custom', label: t('donate.custom.amount') }
  ]

  const monthlyOptions = [
    { value: 'supporter', label: t('donate.supporter'), amount: t('donate.monthly.500') },
    { value: 'sponsor', label: t('donate.sponsor'), amount: t('donate.monthly.1000') },
    { value: 'friend', label: t('donate.friend'), amount: t('donate.monthly.2500') },
    { value: 'champion', label: t('donate.champion'), amount: t('donate.monthly.5000') },
    { value: 'hero', label: t('donate.hero'), amount: t('donate.monthly.10000') }
  ]

  const programs = [
    { value: 'india-scholars', label: t('donate.programs.india.scholars'), description: t('donate.programs.india.scholars.desc'), priority: true },
    { value: 'rural-education', label: t('donate.programs.rural.education'), description: t('donate.programs.rural.education.desc'), priority: true },
    { value: 'tribal-empowerment', label: t('donate.programs.tribal.empowerment'), description: t('donate.programs.tribal.empowerment.desc'), priority: true },
    { value: 'deaf-education', label: t('donate.programs.deaf.education'), description: t('donate.programs.deaf.education.desc'), priority: false },
    { value: 'e-learning', label: t('donate.programs.elearning'), description: t('donate.programs.elearning.desc'), priority: false },
    { value: 'youth-guidance', label: t('donate.programs.youth.guidance'), description: t('donate.programs.youth.guidance.desc'), priority: false },
    { value: 'general', label: t('donate.programs.general'), description: t('donate.programs.general.desc'), priority: false }
  ]

  const impactStories = [
    {
      name: t('donate.impact.story1.name'),
      location: t('donate.impact.story1.location'),
      story: t('donate.impact.story1.story'),
      amount: t('donate.impact.story1.amount'),
      impact: t('donate.impact.story1.impact')
    },
    {
      name: t('donate.impact.story2.name'),
      location: t('donate.impact.story2.location'),
      story: t('donate.impact.story2.story'),
      amount: t('donate.impact.story2.amount'),
      impact: t('donate.impact.story2.impact')
    },
    {
      name: t('donate.impact.story3.name'),
      location: t('donate.impact.story3.location'),
      story: t('donate.impact.story3.story'),
      amount: t('donate.impact.story3.amount'),
      impact: t('donate.impact.story3.impact')
    }
  ]

  const handleDonationChange = (value) => {
    setDonationAmount(value)
    if (value !== 'custom') {
      setCustomAmount('')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const amount = donationAmount === 'custom' ? customAmount : donationAmount
    console.log('Donation submitted:', { amount, program: selectedProgram, method: donationMethod, currency })
    
    // Dummy implementation - would redirect to actual payment processor
    if (donationMethod === 'upi') {
      alert('Thank you for your donation! You will be redirected to UPI payment. Please use UPI ID: visions@okicici')
    } else if (donationMethod === 'paytm') {
      alert('Thank you! Please complete your donation through Paytm. Paytm Number: 9876543210')
    } else if (donationMethod === 'bank') {
      alert('Thank you! Please transfer to: Visions Global Empowerment, Account: 1234567890, IFSC: ICIC0001234, Bank: ICICI Bank')
    } else if (donationMethod === 'international') {
      alert('Thank you for your international donation! You will be redirected to PayPal for secure payment processing.')
    }
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-600 to-red-700 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">{t('donate.india.title')}</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            {t('donate.india.subtitle')}
          </p>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">{t('donate.impact.stories.title')}</h2>
            <p className="text-xl text-[#5C5C5C] max-w-3xl mx-auto">
              {t('donate.impact.stories.subtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {impactStories.map((story, index) => (
              <div key={index} className="bg-orange-50 border border-orange-200 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-orange-600 font-bold text-lg">🇮🇳</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1C1C1C]">{story.name}</h3>
                    <p className="text-sm text-[#5C5C5C]">{story.location}</p>
                  </div>
                </div>
                <p className="text-[#3A3A3A] mb-4 italic">"{story.story}"</p>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-sm text-[#5C5C5C]">{t('donate.impact.your.donation')}</div>
                  <div className="font-bold text-orange-600 text-lg">{story.amount}</div>
                  <div className="text-sm text-[#5C5C5C]">{t('donate.impact.provides')}</div>
                  <div className="font-semibold text-[#1C1C1C]">{story.impact}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Methods */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">{t('donate.payment.methods.title')}</h2>
            <p className="text-xl text-[#5C5C5C] max-w-3xl mx-auto">
              {t('donate.payment.methods.subtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* UPI Option */}
            <div className="bg-white border border-[#E0E0E0] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="text-center mb-4">
                <span className="text-4xl">📱</span>
              </div>
              <h3 className="text-xl font-semibold text-[#1C1C1C] mb-3 text-center">{t('donate.upi.title')}</h3>
              <p className="text-[#5C5C5C] text-center mb-4 text-sm">
                {t('donate.upi.description')}
              </p>
              <button
                onClick={() => setDonationMethod('upi')}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors duration-200 ${
                  donationMethod === 'upi'
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-[#1C1C1C] hover:bg-gray-200'
                }`}
              >
                {t('donate.upi.select')}
              </button>
            </div>

            {/* Paytm Option */}
            <div className="bg-white border border-[#E0E0E0] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="text-center mb-4">
                <span className="text-4xl">💳</span>
              </div>
              <h3 className="text-xl font-semibold text-[#1C1C1C] mb-3 text-center">{t('donate.paytm.title')}</h3>
              <p className="text-[#5C5C5C] text-center mb-4 text-sm">
                {t('donate.paytm.description')}
              </p>
              <button
                onClick={() => setDonationMethod('paytm')}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors duration-200 ${
                  donationMethod === 'paytm'
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-[#1C1C1C] hover:bg-gray-200'
                }`}
              >
                {t('donate.paytm.select')}
              </button>
            </div>

            {/* Bank Transfer Option */}
            <div className="bg-white border border-[#E0E0E0] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="text-center mb-4">
                <span className="text-4xl">🏦</span>
              </div>
              <h3 className="text-xl font-semibold text-[#1C1C1C] mb-3 text-center">{t('donate.bank.title')}</h3>
              <p className="text-[#5C5C5C] text-center mb-4 text-sm">
                {t('donate.bank.description')}
              </p>
              <button
                onClick={() => setDonationMethod('bank')}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors duration-200 ${
                  donationMethod === 'bank'
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-[#1C1C1C] hover:bg-gray-200'
                }`}
              >
                {t('donate.bank.select')}
              </button>
            </div>

            {/* International Option */}
            <div className="bg-white border border-[#E0E0E0] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="text-center mb-4">
                <span className="text-4xl">🌍</span>
              </div>
              <h3 className="text-xl font-semibold text-[#1C1C1C] mb-3 text-center">{t('donate.international.title')}</h3>
              <p className="text-[#5C5C5C] text-center mb-4 text-sm">
                {t('donate.international.description')}
              </p>
              <button
                onClick={() => setDonationMethod('international')}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors duration-200 ${
                  donationMethod === 'international'
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-[#1C1C1C] hover:bg-gray-200'
                }`}
              >
                {t('donate.international.select')}
              </button>
            </div>
          </div>

          {/* Payment Details */}
          {donationMethod === 'upi' && (
            <div className="bg-orange-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-[#1C1C1C] mb-4">{t('donate.upi.details')}</h3>
              <div className="text-[#5C5C5C]">
                <p className="font-semibold">{t('donate.upi.id')}</p>
                <p className="text-sm mt-2">{t('donate.upi.instructions')}</p>
              </div>
            </div>
          )}

          {donationMethod === 'paytm' && (
            <div className="bg-orange-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-[#1C1C1C] mb-4">{t('donate.paytm.details')}</h3>
              <div className="text-[#5C5C5C]">
                <p className="font-semibold">{t('donate.paytm.number')}</p>
                <p className="text-sm mt-2">{t('donate.paytm.instructions')}</p>
              </div>
            </div>
          )}

          {donationMethod === 'bank' && (
            <div className="bg-orange-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-[#1C1C1C] mb-4">{t('donate.bank.details')}</h3>
              <div className="text-[#5C5C5C]">
                <p className="font-semibold">Visions Global Empowerment</p>
                <p>{t('donate.bank.account')}</p>
                <p>{t('donate.bank.ifsc')}</p>
                <p>{t('donate.bank.name')}</p>
                <p>{t('donate.bank.branch')}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl p-8 shadow-sm border border-orange-200">
            <h2 className="text-3xl font-bold text-[#1C1C1C] mb-8 text-center">{t('donate.donate.now')}</h2>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Currency Selection */}
              <div>
                <label className="block text-lg font-semibold text-[#1C1C1C] mb-4">
                  {t('donate.currency.title')}
                </label>
                <div className="grid md:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setCurrency('INR')}
                    className={`p-4 border-2 rounded-lg font-semibold transition-colors duration-200 ${
                      currency === 'INR'
                        ? 'border-orange-600 bg-orange-600 text-white'
                        : 'border-[#DADADA] text-[#1C1C1C] hover:border-orange-600'
                    }`}
                  >
                    🇮🇳 {t('donate.currency.inr')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency('USD')}
                    className={`p-4 border-2 rounded-lg font-semibold transition-colors duration-200 ${
                      currency === 'USD'
                        ? 'border-orange-600 bg-orange-600 text-white'
                        : 'border-[#DADADA] text-[#1C1C1C] hover:border-orange-600'
                    }`}
                  >
                    🇺🇸 {t('donate.currency.usd')}
                  </button>
                </div>
              </div>

              {/* Donation Type */}
              <div>
                <label className="block text-lg font-semibold text-[#1C1C1C] mb-4">
                  {t('donate.type')}
                </label>
                <div className="grid md:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setDonationAmount('')}
                    className={`p-4 border-2 rounded-lg font-semibold transition-colors duration-200 ${
                      !donationAmount.includes('monthly')
                        ? 'border-orange-600 bg-orange-600 text-white'
                        : 'border-[#DADADA] text-[#1C1C1C] hover:border-orange-600'
                    }`}
                  >
                    {t('donate.one.time.donation')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDonationAmount('monthly')}
                    className={`p-4 border-2 rounded-lg font-semibold transition-colors duration-200 ${
                      donationAmount === 'monthly'
                        ? 'border-orange-600 bg-orange-600 text-white'
                        : 'border-[#DADADA] text-[#1C1C1C] hover:border-orange-600'
                    }`}
                  >
                    {t('donate.monthly.donation')}
                  </button>
                </div>
              </div>

              {/* Donation Amount */}
              {donationAmount !== 'monthly' && (
                <div>
                  <label className="block text-lg font-semibold text-[#1C1C1C] mb-4">
                    {t('donate.amount')}
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {donationOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleDonationChange(option.value)}
                        className={`p-4 border-2 rounded-lg font-semibold transition-colors duration-200 ${
                          donationAmount === option.value
                            ? 'border-orange-600 bg-orange-600 text-white'
                            : 'border-[#DADADA] text-[#1C1C1C] hover:border-orange-600'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                  
                  {donationAmount === 'custom' && (
                    <div className="mt-4">
                      <input
                        type="number"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        placeholder={t('donate.enter.amount')}
                        className="w-full px-4 py-3 border border-[#DADADA] rounded-lg focus:border-orange-600 focus:ring-2 focus:ring-orange-600 focus:ring-opacity-20"
                        min="1"
                        step="1"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Monthly Donation Options */}
              {donationAmount === 'monthly' && (
                <div>
                  <label className="block text-lg font-semibold text-[#1C1C1C] mb-4">
                    {t('donate.monthly.levels')}
                  </label>
                  <div className="space-y-3">
                    {monthlyOptions.map((option) => (
                      <label key={option.value} className="flex items-center space-x-3 cursor-pointer p-3 border border-[#DADADA] rounded-lg hover:bg-orange-50">
                        <input
                          type="radio"
                          name="monthly"
                          value={option.value}
                          onChange={() => setDonationAmount(option.value)}
                          className="text-orange-600 focus:ring-orange-600"
                        />
                        <div>
                          <div className="font-semibold text-[#1C1C1C]">{option.label}</div>
                          <div className="text-[#5C5C5C] text-sm">{option.amount}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Program Selection */}
              <div>
                <label className="block text-lg font-semibold text-[#1C1C1C] mb-4">
                  {t('donate.program.selection')}
                </label>
                <div className="space-y-3">
                  {programs.map((program) => (
                    <label key={program.value} className="flex items-start space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="program"
                        value={program.value}
                        checked={selectedProgram === program.value}
                        onChange={(e) => setSelectedProgram(e.target.value)}
                        className="mt-1 text-orange-600 focus:ring-orange-600"
                      />
                      <div className="flex-1">
                        <div className="flex items-center">
                          <div className="font-semibold text-[#1C1C1C]">{program.label}</div>
                          {program.priority && (
                            <span className="ml-2 bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
                              {t('donate.priority')}
                            </span>
                          )}
                        </div>
                        <div className="text-[#5C5C5C] text-sm">{program.description}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Donation Summary */}
              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-[#1C1C1C] mb-4">{t('donate.summary')}</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#5C5C5C]">{t('donate.summary.type')}</span>
                    <span className="font-semibold">
                      {donationAmount === 'monthly' ? t('donate.monthly.donation') : t('donate.one.time.donation')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C5C5C]">{t('donate.summary.amount')}</span>
                    <span className="font-semibold">
                      {donationAmount === 'monthly' 
                        ? monthlyOptions.find(o => o.value === donationAmount)?.amount || t('donate.select.level')
                        : `${currency === 'INR' ? '₹' : '$'}${donationAmount === 'custom' ? customAmount || '0' : donationAmount}`
                      }
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C5C5C]">{t('donate.summary.program')}</span>
                    <span className="font-semibold">
                      {programs.find(p => p.value === selectedProgram)?.label}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C5C5C]">{t('donate.summary.method')}</span>
                    <span className="font-semibold capitalize">
                      {donationMethod === 'upi' ? 'UPI' : 
                       donationMethod === 'paytm' ? 'Paytm' : 
                       donationMethod === 'bank' ? t('donate.bank.transfer') : t('donate.international.payment')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!donationAmount || (donationAmount === 'custom' && !customAmount)}
                className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-4 px-6 rounded-lg font-semibold text-lg transition-colors duration-200"
              >
                {donationMethod === 'upi' ? t('donate.submit.upi') : 
                 donationMethod === 'paytm' ? t('donate.submit.paytm') : 
                 donationMethod === 'bank' ? t('donate.submit.bank') : 
                 t('donate.submit.international')}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Tax Benefits */}
      <section className="py-16 px-4 bg-orange-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#1C1C1C] mb-6">{t('donate.tax.benefits.title')}</h2>
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <p className="text-[#5C5C5C] mb-4">
              {t('donate.tax.benefits.description')}
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">80G</div>
                <div className="text-sm text-[#5C5C5C]">{t('donate.tax.80g')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">FCRA</div>
                <div className="text-sm text-[#5C5C5C]">{t('donate.tax.fcra')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Donate 