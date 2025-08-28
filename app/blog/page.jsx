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
import { Calendar, User, ArrowRight } from "lucide-react"
import { useTranslation } from "../../hooks/useTranslation"

export default function BlogPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const { t } = useTranslation()

  const navItems = [
    { name: t("nav.services"), link: "/services" },
    { name: t("nav.successStories"), link: "/success-stories" },
    { name: t("nav.blog"), link: "/blog" },
    { name: t("nav.resources"), link: "/ressources" },
    { name: t("nav.about"), link: "/about" },
  ]

  const categories = [
    { id: "all", name: "Tous les articles" },
    { id: "marketing", name: "Marketing Digital" },
    { id: "design", name: "Design & UX" },
    { id: "development", name: "Développement" },
    { id: "trends", name: "Tendances" },
    { id: "ai", name: "Intelligence Artificielle" },
  ]

  const blogPosts = [
    {
      id: 1,
      title: "Les 5 erreurs qui tuent le ROI de vos publicités Meta en 2025",
      excerpt:
        "Vous investissez des milliers d'euros chaque mois, mais les résultats stagnent. Le problème n'est peut-être pas votre budget, mais votre approche. Dans cet article, nous analysons les 5 erreurs critiques que nous observons chez nos nouveaux clients et comment les corriger...",
      category: "marketing",
      author: "Marie Dubois",
      date: "15 Mars 2024",
      readTime: "8 min",
      image: "/marketing-guide-book.png",
      featured: true,
    },
    {
      id: 2,
      title: "Headless CMS : Est-ce la bonne solution pour votre entreprise ?",
      excerpt:
        "Les CMS headless révolutionnent le développement web. Mais sont-ils adaptés à tous les projets ? Découvrez les avantages, inconvénients et cas d'usage.",
      category: "development",
      author: "Thomas Martin",
      date: "12 Mars 2024",
      readTime: "6 min",
      image: "/content-strategy-template.png",
      featured: false,
    },
    {
      id: 3,
      title: "Comment un bon branding vous permet de doubler vos prix (et pourquoi vos clients vous remercieront)",
      excerpt:
        "Un branding fort n'est pas qu'une question d'esthétique. C'est un levier stratégique qui justifie des prix premium et fidélise vos clients.",
      category: "design",
      author: "Sophie Laurent",
      date: "10 Mars 2024",
      readTime: "7 min",
      image: "/ux-ui-checklist.png",
      featured: false,
    },
    {
      id: 4,
      title: "3 façons simples d'intégrer l'IA dans votre marketing dès demain",
      excerpt:
        "L'intelligence artificielle n'est plus réservée aux géants de la tech. Découvrez 3 applications concrètes pour optimiser votre marketing dès maintenant.",
      category: "ai",
      author: "Marie Dubois",
      date: "8 Mars 2024",
      readTime: "5 min",
      image: "/digital-transformation-guide.png",
      featured: false,
    },
  ]

  const filteredPosts =
    selectedCategory === "all" ? blogPosts : blogPosts.filter((post) => post.category === selectedCategory)

  const featuredPost = blogPosts.find((post) => post.featured)
  const regularPosts = filteredPosts.filter((post) => !post.featured)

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
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-nohemi font-black text-white mb-6 leading-tight">
            {t("blog.hero.title").includes("services") ? (
              <>
                Au-delà des <span className="text-[#4A9B8E]">services</span>.
                <br />
                La <span className="text-[#F5D63D]">stratégie</span> en action.
              </>
            ) : (
              <>
                Beyond <span className="text-[#4A9B8E]">services</span>.
                <br />
                This is <span className="text-[#F5D63D]">strategy</span> in action.
              </>
            )}
          </h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto font-nohemi leading-relaxed">
            {t("blog.hero.description")}
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="pb-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-nohemi font-semibold transition-all duration-200 ${
                  selectedCategory === category.id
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

      {/* Latest Insights Title */}
      <section className="pb-8 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-nohemi font-bold text-white mb-6">
            {t("blog.latest.title").includes("analyses") ? (
              <>
                Nos dernières <span className="text-[#4A9B8E]">analyses</span>.
              </>
            ) : (
              <>
                Our Latest <span className="text-[#4A9B8E]">Insights</span>.
              </>
            )}
          </h2>
        </div>
      </section>

      {/* Featured Article */}
      {selectedCategory === "all" && featuredPost && (
        <section className="pb-16 px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="bg-[#0F2A26] rounded-3xl overflow-hidden border border-white/10 hover:border-[#4A9B8E]/30 transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative">
                  <img
                    src={featuredPost.image || "/placeholder.svg"}
                    alt={featuredPost.title}
                    className="w-full h-80 lg:h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#F5D63D] text-[#1A3A35] px-3 py-1 rounded-full text-sm font-nohemi font-semibold">
                      Article vedette
                    </span>
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="bg-[#4A9B8E] text-[#1A3A35] px-3 py-1 rounded-full text-sm font-nohemi font-semibold capitalize">
                      {featuredPost.category}
                    </span>
                    <div className="flex items-center text-gray-400 text-sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      {featuredPost.date}
                    </div>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-nohemi font-bold text-white mb-4">{featuredPost.title}</h2>
                  <p className="text-gray-300 font-nohemi mb-6 leading-relaxed">{featuredPost.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-400 text-sm">
                      <User className="w-4 h-4 mr-2" />
                      {featuredPost.author} • {featuredPost.readTime} de lecture
                    </div>
                    <button className="bg-[#4A9B8E] hover:bg-[#3A8B7E] text-[#1A3A35] px-6 py-3 rounded-xl font-bold transition-all duration-200 transform hover:scale-105 flex items-center">
                      Lire l'analyse complète
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="pb-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <article
                key={post.id}
                className="bg-[#0F2A26] rounded-3xl overflow-hidden border border-white/10 hover:border-[#4A9B8E]/30 transition-all duration-300 group"
              >
                <div className="relative">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#4A9B8E] text-[#1A3A35] px-3 py-1 rounded-full text-sm font-nohemi font-semibold capitalize">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center text-gray-400 text-sm mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    {post.date}
                  </div>

                  <h3 className="text-xl font-nohemi font-bold text-white mb-3 group-hover:text-[#4A9B8E] transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-gray-300 font-nohemi mb-4 leading-relaxed text-sm">{post.excerpt}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-400 text-sm">
                      <User className="w-4 h-4 mr-2" />
                      {post.author}
                    </div>
                    <span className="text-gray-400 text-sm">{post.readTime}</span>
                  </div>

                  <button className="w-full mt-4 bg-transparent border border-[#4A9B8E] text-[#4A9B8E] hover:bg-[#4A9B8E] hover:text-[#1A3A35] px-4 py-2 rounded-xl font-bold transition-all duration-200 flex items-center justify-center">
                    Lire l'article
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 px-6 lg:px-12 bg-[#0F2A26]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-nohemi font-bold text-white mb-6">{t("blog.newsletter.title")}</h2>
          <p className="text-xl text-gray-300 mb-8 font-nohemi">{t("blog.newsletter.description")}</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder={t("blog.newsletter.placeholder")}
              className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4A9B8E] focus:border-transparent font-nohemi"
            />
            <button className="px-6 py-3 bg-[#F5D63D] hover:bg-[#E8B931] text-[#1A3A35] font-bold rounded-xl transition-all duration-200 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center">
              S'abonner
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
