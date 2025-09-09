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
import { Calendar, User, ArrowRight } from "lucide-react"
import { useTranslation } from "../../hooks/useTranslation"

export default function BlogPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const { t, language } = useTranslation()

  const navItems = [
    { name: t("nav.services"), link: "/services" },
    { name: t("nav.successStories"), link: "/success-stories" },
    { name: t("nav.blog"), link: "/blog" },
    { name: t("nav.resources"), link: "/ressources" },
    { name: t("nav.about"), link: "/about" },
  ]

  const categories = [
    { id: "all", name: t("blog.categories.all") },
    { id: "marketing", name: t("blog.categories.marketing") },
    { id: "design", name: t("blog.categories.design") },
    { id: "development", name: t("blog.categories.development") },
    { id: "trends", name: t("blog.categories.trends") },
    { id: "ai", name: t("blog.categories.ai") },
  ]

  const blogPosts = [
    {
      id: 1,
      title: language === "fr" 
        ? "Les 5 erreurs qui tuent le ROI de vos publicités Meta en 2025"
        : "5 Mistakes That Kill Your Meta Ads ROI in 2025",
      excerpt: language === "fr"
        ? "Vous investissez des milliers d'euros chaque mois, mais les résultats stagnent. Le problème n'est peut-être pas votre budget, mais votre approche. Dans cet article, nous analysons les 5 erreurs critiques que nous observons chez nos nouveaux clients et comment les corriger..."
        : "You invest thousands of euros every month, but results stagnate. The problem might not be your budget, but your approach. In this article, we analyze the 5 critical mistakes we see with our new clients and how to fix them...",
      category: "marketing",
      author: "Marie Dubois",
      date: language === "fr" ? "15 Mars 2024" : "March 15, 2024",
      readTime: language === "fr" ? "8 min" : "8 min",
      image: "/marketing-strategy.png",
      featured: true,
    },
    {
      id: 2,
      title: language === "fr"
        ? "Headless CMS : Est-ce la bonne solution pour votre entreprise ?"
        : "Headless CMS: Is it the right solution for your business?",
      excerpt: language === "fr"
        ? "Les CMS headless révolutionnent le développement web. Mais sont-ils adaptés à tous les projets ? Découvrez les avantages, inconvénients et cas d'usage."
        : "Headless CMS are revolutionizing web development. But are they suitable for all projects? Discover the advantages, disadvantages and use cases.",
      category: "development",
      author: "Thomas Martin",
      date: language === "fr" ? "12 Mars 2024" : "March 12, 2024",
      readTime: language === "fr" ? "6 min" : "6 min",
      image: "/web-development.png",
      featured: false,
    },
    {
      id: 3,
      title: language === "fr"
        ? "Comment un bon branding vous permet de doubler vos prix (et pourquoi vos clients vous remercieront)"
        : "How good branding allows you to double your prices (and why your clients will thank you)",
      excerpt: language === "fr"
        ? "Un branding fort n'est pas qu'une question d'esthétique. C'est un levier stratégique qui justifie des prix premium et fidélise vos clients."
        : "Strong branding isn't just about aesthetics. It's a strategic lever that justifies premium prices and builds customer loyalty.",
      category: "design",
      author: "Sophie Laurent",
      date: language === "fr" ? "10 Mars 2024" : "March 10, 2024",
      readTime: language === "fr" ? "7 min" : "7 min",
      image: "/ux-ui-checklist.png",
      featured: false,
    },
    {
      id: 4,
      title: language === "fr"
        ? "3 façons simples d'intégrer l'IA dans votre marketing dès demain"
        : "3 simple ways to integrate AI into your marketing tomorrow",
      excerpt: language === "fr"
        ? "L'intelligence artificielle n'est plus réservée aux géants de la tech. Découvrez 3 applications concrètes pour optimiser votre marketing dès maintenant."
        : "Artificial intelligence is no longer reserved for tech giants. Discover 3 concrete applications to optimize your marketing right now.",
      category: "ai",
      author: "Marie Dubois",
      date: language === "fr" ? "8 Mars 2024" : "March 8, 2024",
      readTime: language === "fr" ? "5 min" : "5 min",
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
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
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
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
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
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-200 ${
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
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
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
                <div className="relative h-80 lg:h-full">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#F5D63D] text-[#1A3A35] px-3 py-1 rounded-full text-sm font-semibold">
                      {language === "fr" ? "Article vedette" : "Featured article"}
                    </span>
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="bg-[#4A9B8E] text-[#1A3A35] px-3 py-1 rounded-full text-sm font-semibold capitalize">
                      {language === "fr" 
                        ? (featuredPost.category === "marketing" ? "Marketing Digital" : featuredPost.category)
                        : featuredPost.category}
                    </span>
                    <div className="flex items-center text-gray-400 text-sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      {featuredPost.date}
                    </div>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">{featuredPost.title}</h2>
                  <p className="text-gray-300 mb-6 leading-relaxed">{featuredPost.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-400 text-sm">
                      <User className="w-4 h-4 mr-2" />
                      {featuredPost.author} • {featuredPost.readTime} {language === "fr" ? "de lecture" : "read"}
                    </div>
                    <button className="bg-[#4A9B8E] hover:bg-[#3A8B7E] text-[#1A3A35] px-6 py-3 rounded-xl font-bold transition-all duration-200 transform hover:scale-105 flex items-center">
                      {language === "fr" ? "Lire l'analyse complète" : "Read full analysis"}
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
                <div className="relative h-48">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#4A9B8E] text-[#1A3A35] px-3 py-1 rounded-full text-sm font-semibold capitalize">
                      {language === "fr" 
                        ? (post.category === "marketing" ? "Marketing Digital" : 
                           post.category === "development" ? "Développement" :
                           post.category === "design" ? "Design" :
                           post.category === "ai" ? "Intelligence Artificielle" : post.category)
                        : post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center text-gray-400 text-sm mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    {post.date}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#4A9B8E] transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-gray-300 mb-4 leading-relaxed text-sm">{post.excerpt}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-400 text-sm">
                      <User className="w-4 h-4 mr-2" />
                      {post.author}
                    </div>
                    <span className="text-gray-400 text-sm">{post.readTime}</span>
                  </div>

                  <button className="w-full mt-4 bg-transparent border border-[#4A9B8E] text-[#4A9B8E] hover:bg-[#4A9B8E] hover:text-[#1A3A35] px-4 py-2 rounded-xl font-bold transition-all duration-200 flex items-center justify-center">
                    {language === "fr" ? "Lire l'article" : "Read article"}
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
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{t("blog.newsletter.title")}</h2>
          <p className="text-xl text-gray-300 mb-8">{t("blog.newsletter.description")}</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder={t("blog.newsletter.placeholder")}
              className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4A9B8E] focus:border-transparent"
            />
            <button className="px-6 py-3 bg-[#F5D63D] hover:bg-[#E8B931] text-[#1A3A35] font-bold rounded-xl transition-all duration-200 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center">
              {t("blog.newsletter.subscribe")}
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}