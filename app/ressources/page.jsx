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
import { Download, BookOpen, Video, FileText, ArrowRight, Users, Code, BarChart3, TrendingUp } from "lucide-react"
import { useTranslation } from "../../hooks/useTranslation"

export default function RessourcesPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState("all")
  const { t } = useTranslation()

  const navItems = [
    { name: t("nav.services"), link: "/services" },
    { name: t("nav.successStories"), link: "/success-stories" },
    { name: t("nav.blog"), link: "/blog" },
    { name: t("nav.resources"), link: "/ressources" },
    { name: t("nav.about"), link: "/about" },
  ]

  const categories = [
    { id: "all", name: t("resources.categories.all") },
    { id: "guides", name: t("resources.categories.guides") },
    { id: "templates", name: t("resources.categories.templates") },
    { id: "webinars", name: t("resources.categories.webinars") },
    { id: "case-studies", name: t("resources.categories.caseStudies") },
  ]

  const resources = [
    {
      id: 1,
      title: "Guide complet du Marketing Digital 2024",
      description: "Tout ce que vous devez savoir pour réussir votre stratégie marketing digital cette année.",
      category: "guides",
      type: "PDF",
      icon: BookOpen,
      image: "/marketing-strategy.png",
      downloadCount: "2.5k",
    },
    {
      id: 2,
      title: "Template de Stratégie de Contenu",
      description: "Un template prêt à utiliser pour planifier et organiser votre stratégie de contenu.",
      category: "templates",
      type: "Excel",
      icon: FileText,
      image: "/digital-transformation-guide.png",
      downloadCount: "1.8k",
    },
    {
      id: 3,
      title: "Webinar: SEO en 2024",
      description: "Les dernières tendances SEO et comment optimiser votre site pour les moteurs de recherche.",
      category: "webinars",
      type: "Vidéo",
      icon: Video,
      image: "/seo-webinar-presentation.png",
      downloadCount: "3.2k",
    },
    {
      id: 4,
      title: "Check-list UX/UI Design",
      description: "Une check-list complète pour améliorer l'expérience utilisateur de votre site web.",
      category: "templates",
      type: "PDF",
      icon: FileText,
      image: "/ux-ui-checklist.png",
      downloadCount: "1.9k",
    },
    {
      id: 5,
      title: "Guide du Développement Web Moderne",
      description: "Les meilleures pratiques pour créer des applications web performantes et modernes.",
      category: "guides",
      type: "PDF",
      icon: Code,
      image: "/web-development.png",
      downloadCount: "2.1k",
    },
    {
      id: 6,
      title: "Template d'Équipe Moderne",
      description: "Présentation professionnelle pour mettre en valeur votre équipe et votre expertise.",
      category: "templates",
      type: "PowerPoint",
      icon: Users,
      image: "/modern-office-team.png",
      downloadCount: "1.5k",
    }
  ]

  const filteredResources =
    activeCategory === "all" ? resources : resources.filter((resource) => resource.category === activeCategory)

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
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">
            <span className="text-[#4A9B8E]">{t("resources.hero.title")}</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t("resources.hero.description")}
          </p>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="pb-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-200 ${
                  activeCategory === category.id
                    ? "bg-[#4A9B8E] text-[#1A3A35]"
                    : "bg-[#0F2A26] text-gray-300 hover:text-white border border-white/10"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="pb-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((resource) => (
              <div
                key={resource.id}
                className="bg-[#0F2A26] rounded-3xl overflow-hidden border border-white/10 hover:border-[#4A9B8E]/30 transition-all duration-300 group"
              >
                <div className="relative h-48">
                  <Image
                    src={resource.image}
                    alt={resource.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#4A9B8E] text-[#1A3A35] px-3 py-1 rounded-full text-sm font-semibold">
                      {resource.type}
                    </span>
                  </div>
                  
                  <div className="absolute top-4 right-4">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <resource.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#4A9B8E] transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">{resource.description}</p>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">{resource.downloadCount} {t("resources.downloads")}</span>
                    <button className="bg-[#F5D63D] hover:bg-[#E8B931] text-[#1A3A35] px-4 py-2 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 flex items-center justify-center">
                      <Download className="w-4 h-4 mr-2" />
                      {t("resources.download")}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 px-6 lg:px-12 bg-[#0F2A26]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            {t("resources.newsletter.title")}
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            {t("resources.newsletter.description")}
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 bg-[#1A3A35] border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-[#4A9B8E]"
              />
              <button className="px-6 py-3 bg-[#F5D63D] hover:bg-[#E8B931] text-[#1A3A35] font-bold rounded-xl transition-all duration-200 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center">
                {t("resources.newsletter.subscribe")}
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}