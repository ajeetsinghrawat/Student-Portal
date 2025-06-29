import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import logo from '../assets/logo.jpg'

const Footer = () => {
  const { t } = useTranslation()

  return (
    <footer className="bg-[#1C1C1C] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <img src={logo} alt="Visions Global Empowerment" className="h-12 w-auto mr-4" />
              <h3 className="text-xl font-bold">{t('hero.title')}</h3>
            </div>
            <p className="text-[#B0BEC5] mb-6 max-w-md">
              {t('footer.description')}
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/visionsglobalempowermentindia/" target="_blank" rel="noopener noreferrer" className="text-[#B0BEC5] hover:text-white transition-colors duration-200">
                Facebook
              </a>
              <a href="https://www.linkedin.com/company/visions-global-empowerment-india/" target="_blank" rel="noopener noreferrer" className="text-[#B0BEC5] hover:text-white transition-colors duration-200">
                LinkedIn
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-[#B0BEC5] hover:text-white transition-colors duration-200">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#B0BEC5] hover:text-white transition-colors duration-200">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/testimonies" className="text-[#B0BEC5] hover:text-white transition-colors duration-200">
                  {t('nav.testimonies')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#B0BEC5] hover:text-white transition-colors duration-200">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.contactInfo')}</h4>
            <div className="space-y-3">
              <div className="text-[#B0BEC5]">
                <strong>Email:</strong><br />
                info@visionsindia.org
              </div>
              <div className="text-[#B0BEC5]">
                <strong>Phone:</strong><br />
                +91-XXXXXXXXXX
              </div>
              <div className="text-[#B0BEC5]">
                <strong>Address:</strong><br />
                27, Wireless Road<br />
                Kurunji Nagar West, K.K. Nagar<br />
                Tiruchirappalli, Tamil Nadu 620 021<br />
                India
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-[#B0BEC5] text-sm">
              {t('footer.copyright')}
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-[#B0BEC5] hover:text-white text-sm transition-colors duration-200">
                {t('footer.privacy')}
              </a>
              <a href="#" className="text-[#B0BEC5] hover:text-white text-sm transition-colors duration-200">
                {t('footer.terms')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 