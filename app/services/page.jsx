"use client"

import { useState } from "react"
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarLogo,
  NavbarButton,
} from "../../components/NavBar"
import Footer from "../../components/footer"
import { ArrowRight, CheckCircle, Users, Zap, Target } from "lucide-react"
import { useTranslation } from "../../hooks/useTranslation"

export default function ServicesPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { t } = useTranslation()

  const navItems = [
    { name: t("nav.services"), link: "/services" },
    { name: t("nav.successStories"), link: "/success-stories" },
    { name: t("nav.blog"), link: "/blog" },
    { name: t("nav.resources"), link: "/ressources" },
    { name: t("nav.about"), link: "/about" },
  ]

  const services = [
    {
      icon: Target,
      title: t("services.marketing.title"),
      description: t("services.marketing.description"),
      features: t("services.marketing.features"),
      results: [
        { metric: "+150%", description: "Génération de leads qualifiés en 6 mois" },
        { metric: "+40%", description: "Croissance du CA e-commerce première année" },
      ],
      buttonText: t("services.marketing.button"),
      price: t("services.marketing.price"),
    },
    {
      icon: Zap,
      title: t("services.development.title"),
      description: t("services.development.description"),
      features: t("services.development.features"),
      results: [
        { metric: "+35%", description: "Augmentation du taux de conversion" },
        { metric: "24/7", description: "Votre meilleur commercial actif" },
      ],
      buttonText: t("services.development.button"),
      price: t("services.development.price"),
    },
    {
      icon: Users,
      title: t("services.branding.title"),
      description: t("services.branding.description"),
      features: t("services.branding.features"),
      results: [
        { metric: "+60%", description: "Renforcement de la notoriété" },
        { metric: "Leader", description: "Positionnement incontournable" },
      ],
      buttonText: t("services.branding.button"),
      price: t("services.branding.price"),
    },
  ]

  return (
    <div className="min-h-screen bg-[#1A3A35] text-white">
      {/* Navbar */}
      <Navbar>
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} onItemClick={() => {}} />
          <div className="flex items-center space-x-4">
            <NavbarButton variant="secondary">{t("nav.login")}</NavbarButton>
            <NavbarButton variant="primary">{t("nav.bookCall")}</NavbarButton>
          </div>
        </NavBody>

        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle isOpen={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)} />
          </MobileNavHeader>

          <MobileNavMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)}>
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.link}
                className="block w-full px-4 py-3 text-gray-300 hover:text-white text-base font-medium font-nohemi transition-colors hover:bg-white/10 rounded-2xl text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </MobileNavMenu>
        </MobileNav>
      </Navbar>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-nohemi font-black text-white mb-6 leading-tight">
            {t("services.hero.title").split("dépense").length > 1 ? (
              <>
                Nos services ne sont pas une <span className="text-[#4A9B8E]">dépense</span>.
                <br />
                C'est un <span className="text-[#F5D63D]">investissement</span> dans vos revenus.
              </>
            ) : (
              <>
                Services aren't a <span className="text-[#4A9B8E]">cost</span>.
                <br />
                They're an <span className="text-[#F5D63D]">investment</span> in your revenue.
              </>
            )}
          </h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto font-nohemi leading-relaxed">
            {t("services.hero.description")}
          </p>
        </div>
      </section>

      {/* Section title before services */}
      <section className="pb-8 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-nohemi font-bold text-white mb-6">
            {t("services.proof.title").includes("chiffre") ? (
              <>
                La preuve par le <span className="text-[#4A9B8E]">chiffre</span>.
              </>
            ) : (
              <>
                The proof is in the <span className="text-[#4A9B8E]">numbers</span>.
              </>
            )}
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto font-nohemi">{t("services.proof.description")}</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-12">
            {services.map((service, index) => (
              <div key={index}>
                <div className="bg-[#0F2A26] rounded-3xl p-8 lg:p-12 border border-white/10 hover:border-[#4A9B8E]/30 transition-all duration-300 group">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Left Column - Content */}
                    <div>
                      <div className="flex items-center mb-6">
                        <div className="w-16 h-16 bg-[#4A9B8E] rounded-2xl flex items-center justify-center mr-4">
                          <service.icon className="w-8 h-8 text-[#1A3A35]" />
                        </div>
                        <h3 className="text-2xl lg:text-3xl font-nohemi font-bold text-white">{service.title}</h3>
                      </div>

                      <p className="text-gray-300 mb-8 font-nohemi leading-relaxed text-lg">{service.description}</p>

                      {/* Results Metrics */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        {service.results.map((result, idx) => (
                          <div key={idx} className="bg-[#1A3A35] rounded-2xl p-4 text-center">
                            <div className="text-2xl lg:text-3xl font-nohemi font-bold text-[#F5D63D] mb-2">
                              {result.metric}
                            </div>
                            <div className="text-sm text-gray-300 font-nohemi">{result.description}</div>
                          </div>
                        ))}
                      </div>

                      {/* Prix aligné à gauche */}
                      <div className="text-left">
                        <span className="text-[#4A9B8E] font-bold text-xl">{service.price}</span>
                      </div>
                    </div>

                    {/* Right Column - Features + Button */}
                    <div className="space-y-6">
                      {/* Features Container */}
                      <div className="bg-[#1A3A35] rounded-2xl p-6">
                        <h4 className="text-lg font-bold text-white mb-6">
                          {t("services.hero.title").includes("dépense") ? "Services détaillés :" : "Detailed services:"}
                        </h4>
                        <ul className="space-y-4">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center text-gray-300">
                              <CheckCircle className="w-5 h-5 text-[#4A9B8E] mr-3 flex-shrink-0" />
                              <span className="font-nohemi">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Bouton jaune avec la même largeur que le container au-dessus */}
                      <button className="w-full bg-[#F5D63D] hover:bg-[#E8B931] text-[#1A3A35] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center shadow-lg hover:shadow-xl">
                        {service.buttonText}
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-nohemi font-bold text-white mb-6">{t("services.cta.title")}</h2>
          <p className="text-xl text-gray-300 mb-8 font-nohemi">{t("services.cta.description")}</p>
          <button className="bg-[#F5D63D] hover:bg-[#E8B931] text-[#1A3A35] px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl">
            Prendre un rendez-vous gratuit
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}