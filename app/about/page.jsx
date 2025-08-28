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
      role: "CEO & Fondatrice",
      image: "/placeholder.svg?height=128&width=128&text=Marie+Dubois",
      description:
        "Après 10 ans à voir des stratégies brillantes échouer à cause d'une mauvaise exécution technique, j'ai fondé The Slogan Hub avec une seule idée en tête : construire l'agence que j'aurais rêvé d'engager.",
    },
    {
      name: "Thomas Martin",
      role: "Directeur Créatif",
      image: "/placeholder.svg?height=128&width=128&text=Thomas+Martin",
      description: "Expert en design et branding avec plus de 12 ans d'expérience dans les plus grandes agences.",
    },
    {
      name: "Sophie Laurent",
      role: "Lead Developer",
      image: "/placeholder.svg?height=128&width=128&text=Sophie+Laurent",
      description: "Développeuse full-stack passionnée par les technologies modernes et la performance.",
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
            <NavbarButton variant="secondary">Se connecter</NavbarButton>
            <NavbarButton variant="primary">Prendre un rendez-vous</NavbarButton>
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
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-nohemi font-black text-white mb-6 leading-tight">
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
              <p className="text-xl text-gray-300 mb-8 font-nohemi leading-relaxed">{t("about.hero.description")}</p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-3xl font-nohemi font-bold text-[#4A9B8E] mb-2">100+</div>
                  <div className="text-gray-300 font-nohemi">Projets réalisés</div>
                </div>
                <div>
                  <div className="text-3xl font-nohemi font-bold text-[#4A9B8E] mb-2">5 ans</div>
                  <div className="text-gray-300 font-nohemi">D'expérience</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?height=400&width=600&text=Notre+Equipe"
                alt="Notre équipe"
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-6 lg:px-12 bg-[#0F2A26]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-nohemi font-bold text-white mb-6">{t("about.mission.title")}</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-300 leading-relaxed font-nohemi text-center">
              {t("about.mission.description")}
            </p>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-nohemi font-bold text-white mb-6">{t("about.approach.title")}</h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto font-nohemi">{t("about.approach.description")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {principles.map((principle, index) => (
              <div key={index} className="bg-[#0F2A26] rounded-3xl p-8 border border-white/10 text-center group">
                <div className="w-20 h-20 bg-[#4A9B8E] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <principle.icon className="w-10 h-10 text-[#1A3A35]" />
                </div>
                <h3 className="text-xl font-nohemi font-bold text-white mb-4">{principle.title}</h3>
                <p className="text-gray-300 font-nohemi leading-relaxed">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-24 px-6 lg:px-12 bg-[#0F2A26]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-nohemi font-bold text-white mb-6">{t("about.partners.title")}</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-nohemi">{t("about.partners.description")}</p>
          </div>

          {/* Partner Logos Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
            <div className="bg-white/10 rounded-2xl p-6 w-full h-24 flex items-center justify-center">
              <span className="text-white font-nohemi font-bold">AgriEdge</span>
            </div>
            <div className="bg-white/10 rounded-2xl p-6 w-full h-24 flex items-center justify-center">
              <span className="text-white font-nohemi font-bold">PBXCOM</span>
            </div>
            <div className="bg-white/10 rounded-2xl p-6 w-full h-24 flex items-center justify-center">
              <span className="text-white font-nohemi font-bold">Global Safety</span>
            </div>
            <div className="bg-white/10 rounded-2xl p-6 w-full h-24 flex items-center justify-center">
              <span className="text-white font-nohemi font-bold">TechStart</span>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-nohemi font-bold text-white mb-6">{t("about.team.title")}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-[#0F2A26] rounded-3xl p-8 border border-white/10 text-center group hover:border-[#4A9B8E]/30 transition-all duration-300"
              >
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
                />
                <h3 className="text-xl font-nohemi font-bold text-white mb-2">{member.name}</h3>
                <div className="text-[#4A9B8E] font-nohemi font-semibold mb-4">{member.role}</div>
                <p className="text-gray-300 font-nohemi leading-relaxed italic">"{member.description}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-12 bg-[#0F2A26]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-nohemi font-bold text-white mb-6">{t("about.cta.title")}</h2>
          <p className="text-xl text-gray-300 mb-8 font-nohemi">{t("about.cta.description")}</p>
          {/* Updated CTA Button */}
          <button className="bg-[#F5D63D] hover:bg-[#E8B931] text-[#1A3A35] px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl">
            Commencer la conversation
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
