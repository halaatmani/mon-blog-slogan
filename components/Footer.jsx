"use client"

import { Mail, Phone, MapPin, ArrowRight, Globe } from "lucide-react"
import { useTranslation } from "../hooks/useTranslation"
import { useLanguage } from "../contexts/LanguageContext"

export default function Footer() {
  const { t } = useTranslation()
  const { language, changeLanguage } = useLanguage()

  const languages = [
    { code: "fr", name: "Français", flag: "🇫🇷" },
    { code: "en", name: "English", flag: "🇺🇸" },
  ]

  return (
    <footer className="bg-[#1A3A35] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img src="/logow.webp" alt="The Slogan Hub" className="h-12 w-auto object-contain" />
            </div>
            <p className="text-gray-300 text-base leading-relaxed mb-6 max-w-md font-nohemi">
              {t("footer.description")}
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="w-5 h-5 text-[#F5D63D]" />
                <span className="font-nohemi">hello@thesloganhub.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="w-5 h-5 text-[#F5D63D]" />
                <span className="font-nohemi">+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="w-5 h-5 text-[#F5D63D]" />
                <span className="font-nohemi">Paris, France</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-nohemi font-bold text-white mb-6">{t("footer.services.title")}</h3>
            <ul className="space-y-3">
              {t("footer.services.items").map((service, index) => (
                <li key={index}>
                  <a
                    href="/services"
                    className="text-gray-300 hover:text-[#4A9B8E] transition-colors duration-200 font-nohemi text-sm flex items-center group"
                  >
                    {service}
                    <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-1 transition-all duration-200" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-nohemi font-bold text-white mb-6">{t("footer.company.title")}</h3>
            <ul className="space-y-3">
              {t("footer.company.items").map((item, index) => (
                <li key={index}>
                  <a
                    href={index === 0 ? "/about" : index === 3 ? "/success-stories" : "#"}
                    className="text-gray-300 hover:text-[#4A9B8E] transition-colors duration-200 font-nohemi text-sm flex items-center group"
                  >
                    {item}
                    <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-1 transition-all duration-200" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-nohemi font-bold text-white mb-6">{t("footer.resources.title")}</h3>
            <ul className="space-y-3">
              {t("footer.resources.items").map((resource, index) => (
                <li key={index}>
                  <a
                    href="/ressources"
                    className="text-gray-300 hover:text-[#4A9B8E] transition-colors duration-200 font-nohemi text-sm flex items-center group"
                  >
                    {resource}
                    <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-1 transition-all duration-200" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-12">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-nohemi font-bold text-white mb-4">{t("footer.newsletter.title")}</h3>
            <p className="text-gray-300 mb-6 font-nohemi">{t("footer.newsletter.description")}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder={t("footer.newsletter.placeholder")}
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F5D63D] focus:border-transparent font-nohemi"
              />
              <button className="px-6 py-3 bg-[#F5D63D] hover:bg-[#E8B931] text-[#1A3A35] font-bold rounded-xl transition-all duration-200 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl">
                S'abonner
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
              <div className="text-gray-400 text-sm font-nohemi">{t("footer.bottom.rights")}</div>

              {/* Language Selector */}
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-gray-400" />
                <div className="flex items-center space-x-1 bg-white/5 rounded-lg p-1">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-bold transition-all duration-200 ${
                        language === lang.code
                          ? "bg-[#4A9B8E] text-[#1A3A35] font-bold"
                          : "text-gray-400 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <span className="text-base">{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center md:justify-end space-x-6">
              <a
                href="#"
                className="text-gray-400 hover:text-[#4A9B8E] text-sm font-nohemi transition-colors duration-200"
              >
                {t("footer.bottom.privacy")}
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-[#4A9B8E] text-sm font-nohemi transition-colors duration-200"
              >
                {t("footer.bottom.terms")}
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-[#4A9B8E] text-sm font-nohemi transition-colors duration-200"
              >
                {t("footer.bottom.cookies")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
