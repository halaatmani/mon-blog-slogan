"use client"

import { useState } from "react"
import Image from "next/image"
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
import LogosCarousel from "../../components/LogosCarousel"
import { Target, Zap, Shield } from "lucide-react"
import { useTranslation } from "../../hooks/useTranslation"

export default function AboutPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { t } = useTranslation()

  const navItems = [
    { name: t("nav.services"), link: "/services" },
    { name: t("nav.successStories"), link: "/success-stories" },
    { name: t("nav.blog"), link: "/blog" },
    { name: t("nav.resources"), link: "/ressources" },
    { name: t("nav.about"), link: "/about" },
  ]

  const principles = [
    {
      icon: Target,
      title: t("about.approach.principles.0.title"),
      description: t("about.approach.principles.0.description"),
    },
    {
      icon: Zap,
      title: t("about.approach.principles.1.title"),
      description: t("about.approach.principles.1.description"),
    },
    {
      icon: Shield,
      title: t("about.approach.principles.2.title"),
      description: t("about.approach.principles.2.description"),
    },
  ]

  const team = [
    {
      name: "Marie Dubois",
      role: t("about.team.roles.ceo"),
      image: "/female-developer.png",
      description: t("about.team.descriptions.marie"),
    },
    {
      name: "Thomas Martin",
      role: t("about.team.roles.creative"),
      image: "/creative-director-man.png",
      description: t("about.team.descriptions.thomas"),
    },
    {
      name: "Sophie Laurent",
      role: t("about.team.roles.developer"),
      image: "/modern-office-team.png",
      description: t("about.team.descriptions.sophie"),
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
                className="block w-full px-4 py-3 text-gray-300 hover:text-white text-base font-medium transition-colors hover:bg-white/10 rounded-2xl text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="w-full pt-4 space-y-3 border-t border-white/20">
              <NavbarButton variant="primary" className="w-full font-bold" onClick={() => setIsMenuOpen(false)}>
                {t("nav.bookCall")}
              </NavbarButton>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
                {t("about.hero.title").includes("agence") ? (
                  <>
                    Nous ne sommes pas juste une autre <span className="text-[#4A9B8E]">agence</span>.
                    <br />
                    Nous sommes votre nouvelle <span className="text-[#F5D63D]">équipe de croissance</span>.
                  </>
                ) : (
                  <>
                    We're not just another <span className="text-[#4A9B8E]">agency</span>.
                    <br />
                    We're your new <span className="text-[#F5D63D]">growth team</span>.
                  </>
                )}
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">{t("about.hero.description")}</p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-3xl font-bold text-[#4A9B8E] mb-2">100+</div>
                  <div className="text-gray-300">{t("about.stats.projects")}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#4A9B8E] mb-2">5+</div>
                  <div className="text-gray-300">{t("about.stats.experience")}</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative w-full h-[400px] lg:h-[500px]">
                <Image
                  src="/modern-office-team.png"
                  alt={t("about.hero.imageAlt") || "Équipe moderne au bureau"}
                  fill
                  className="rounded-3xl shadow-2xl object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
              {/* Overlay décoratif optionnel */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#F5D63D] rounded-full opacity-20 blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#4A9B8E] rounded-full opacity-30 blur-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-6 lg:px-12 bg-[#0F2A26]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{t("about.mission.title")}</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-300 leading-relaxed text-center">
              {t("about.mission.description")}
            </p>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{t("about.approach.title")}</h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">{t("about.approach.description")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {principles.map((principle, index) => (
              <div key={index} className="bg-[#0F2A26] rounded-3xl p-8 border border-white/10 text-center group hover:border-[#4A9B8E]/30 transition-all duration-300">
                <div className="w-20 h-20 bg-[#4A9B8E] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <principle.icon className="w-10 h-10 text-[#1A3A35]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{principle.title}</h3>
                <p className="text-gray-300 leading-relaxed">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Carrousel de logos intégré */}
      <LogosCarousel />

      {/* Team Section */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{t("about.team.title")}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-[#0F2A26] rounded-3xl p-8 border border-white/10 text-center group hover:border-[#4A9B8E]/30 transition-all duration-300"
              >
                <div className="relative w-32 h-32 mx-auto mb-6 overflow-hidden rounded-full">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-center"
                    sizes="128px"
                  />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                <div className="text-[#4A9B8E] font-semibold mb-4">{member.role}</div>
                <p className="text-gray-300 leading-relaxed italic">"{member.description}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-12 bg-[#0F2A26]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{t("about.cta.title")}</h2>
          <p className="text-xl text-gray-300 mb-8">{t("about.cta.description")}</p>
          <button className="bg-[#F5D63D] hover:bg-[#E8B931] text-[#1A3A35] px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl">
            {t("about.cta.button")}
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}