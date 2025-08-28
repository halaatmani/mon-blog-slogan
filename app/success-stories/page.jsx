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
import Footer from "../../components/footer" // Fixed footer import to use correct case-sensitive path
import { useTranslation } from "../../hooks/useTranslation"

export default function SuccessStoriesPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { t } = useTranslation()

  const navItems = [
    { name: t("nav.services"), link: "/services" },
    { name: t("nav.successStories"), link: "/success-stories" },
    { name: t("nav.blog"), link: "/blog" },
    { name: t("nav.resources"), link: "/ressources" },
    { name: t("nav.about"), link: "/about" },
  ]

  const stories = [
    {
      client: "AgriEdge",
      industry: "AgriTech",
      image: "/placeholder.svg?height=320&width=480&text=AgriEdge+Office",
      result: "+45% de demandes de démo B2B en 6 mois",
      challenge: "Génération de leads lente et dépendante de méthodes traditionnelles coûteuses",
      solution: "Refonte complète du site web, stratégie SEO et campagnes publicitaires ciblées",
      results: [
        { metric: "Taux de conversion", value: "+45%" },
        { metric: "Coût par lead", value: "-30%" },
        { metric: "Trafic organique", value: "+50%" },
      ],
      testimonial:
        "L'équipe de The Slogan Hub n'a pas seulement livré un site web, elle a compris notre business et a construit une véritable machine à leads. Leur approche intégrée a tout changé.",
      author: "Marie Dubois, CEO AgriEdge",
      detailedDescription:
        "AgriEdge, leader français de l'AgriTech, faisait face à un défi majeur : générer des leads B2B qualifiés dans un secteur hautement technique. Leur site web obsolète et leur stratégie marketing fragmentée limitaient leur croissance. Notre équipe a développé une approche holistique combinant refonte UX/UI, optimisation SEO technique, et campagnes de contenu ciblées sur LinkedIn et Google Ads. En 6 mois, AgriEdge a non seulement atteint ses objectifs, mais les a dépassés avec une augmentation de 45% des demandes de démonstration qualifiées.",
      keyMetrics: [
        { label: "Augmentation du trafic organique", value: "+150%", period: "6 mois" },
        { label: "Réduction du coût d'acquisition client", value: "-35%", period: "3 mois" },
        { label: "Amélioration du taux de conversion", value: "+45%", period: "4 mois" },
        { label: "Croissance du pipeline commercial", value: "+200%", period: "6 mois" },
      ],
    },
    {
      client: "PBXCOM",
      industry: "Télécommunications",
      image: "/placeholder.svg?height=320&width=480&text=PBXCOM+Team",
      result: "Refonte de l'identité et augmentation de la notoriété de 60%",
      challenge: "Repositionnement de marque et modernisation de l'identité visuelle",
      solution: "Création d'identité visuelle, développement e-commerce et stratégie de contenu",
      results: [
        { metric: "Notoriété de marque", value: "+60%" },
        { metric: "Engagement social", value: "+200%" },
        { metric: "Leads qualifiés", value: "+80%" },
      ],
      testimonial:
        "Une collaboration exceptionnelle qui nous a permis de devenir leader sur notre marché. The Slogan Hub a su capturer l'essence de notre marque.",
      author: "Pierre Martin, Fondateur PBXCOM",
      detailedDescription:
        "PBXCOM, spécialiste des solutions de télécommunications d'entreprise, avait besoin d'une refonte complète de son identité pour se démarquer dans un marché concurrentiel. L'entreprise souffrait d'une image vieillissante et d'une communication dispersée. Notre intervention a inclus la création d'une nouvelle identité visuelle moderne, le développement d'une plateforme e-commerce sur-mesure, et le déploiement d'une stratégie de contenu omnicanale. Le résultat : PBXCOM est devenu la référence incontournable de son secteur.",
      keyMetrics: [
        { label: "Augmentation de la notoriété de marque", value: "+60%", period: "8 mois" },
        { label: "Croissance de l'engagement social", value: "+200%", period: "6 mois" },
        { label: "Amélioration des leads qualifiés", value: "+80%", period: "9 mois" },
        { label: "Augmentation du chiffre d'affaires", value: "+40%", period: "12 mois" },
      ],
    },
    {
      client: "Global Safety Consulting",
      industry: "Conseil",
      image: "/placeholder.svg?height=320&width=480&text=Global+Safety+Office",
      result: "Lancement digital et acquisition des premiers clients en 3 mois",
      challenge: "Lancement d'une nouvelle entreprise avec zéro présence digitale",
      solution: "Création complète de l'identité, site web et stratégie de lancement digital",
      results: [
        { metric: "Premiers clients", value: "3 mois" },
        { metric: "Trafic mensuel", value: "+500%" },
        { metric: "Taux de conversion", value: "12%" },
      ],
      testimonial:
        "The Slogan Hub a transformé notre vision en réalité. En 3 mois, nous avions une présence digitale forte et nos premiers clients. Incroyable !",
      author: "Dr. Sophie Laurent, Directrice Global Safety Consulting",
      detailedDescription:
        "Global Safety Consulting démarrait de zéro : pas de site web, pas d'identité visuelle, pas de stratégie digitale. Le défi était de créer une présence crédible et professionnelle dans le secteur exigeant du conseil en sécurité industrielle. En 90 jours, nous avons conçu et déployé une identité de marque complète, développé un site web optimisé pour la conversion, et lancé une stratégie de contenu ciblée. Le résultat a dépassé toutes les attentes avec l'acquisition des premiers clients dès le troisième mois.",
      keyMetrics: [
        { label: "Délai de lancement", value: "90 jours", period: "record" },
        { label: "Premiers clients acquis", value: "3 mois", period: "après lancement" },
        { label: "Taux de conversion site web", value: "12%", period: "dès le 1er mois" },
        { label: "Croissance mensuelle du trafic", value: "+500%", period: "6 mois" },
      ],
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
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-nohemi font-black text-white mb-6 leading-tight">
            {t("successStories.hero.title").includes("mots") ? (
              <>
                Ce ne sont pas que des <span className="text-[#4A9B8E]">mots</span>.
                <br />
                Ce sont des <span className="text-[#F5D63D]">résultats</span>.
              </>
            ) : (
              <>
                Don't just take our <span className="text-[#4A9B8E]">word</span> for it.
                <br />
                See the <span className="text-[#F5D63D]">results</span>.
              </>
            )}
          </h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto font-nohemi leading-relaxed">
            {t("successStories.hero.description")}
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="pb-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-nohemi font-bold text-white mb-6">
            {t("successStories.gallery.title").includes("histoires") ? (
              <>
                Nos histoires de <span className="text-[#4A9B8E]">croissance</span>.
              </>
            ) : (
              <>
                Our <span className="text-[#4A9B8E]">Growth</span> Stories.
              </>
            )}
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto font-nohemi">
            {t("successStories.gallery.description")}
          </p>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-24">
          {stories.map((story, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
            >
              <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                <img
                  src={story.image || "/placeholder.svg"}
                  alt={story.client}
                  className="rounded-3xl shadow-2xl w-full h-80 object-cover"
                />
              </div>

              <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                <div className="bg-[#0F2A26] rounded-3xl p-8 border border-white/10">
                  <div className="flex items-center mb-6">
                    <h3 className="text-3xl font-nohemi font-bold text-white mr-4">{story.client}</h3>
                    <span className="bg-[#4A9B8E] text-[#1A3A35] px-3 py-1 rounded-full text-sm font-nohemi font-semibold">
                      {story.industry}
                    </span>
                  </div>

                  <div className="mb-6">
                    <div className="text-2xl font-nohemi font-bold text-[#F5D63D] mb-4">{story.result}</div>
                  </div>

                  <div className="mb-6">
                    <p className="text-gray-300 font-nohemi leading-relaxed">{story.detailedDescription}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-nohemi font-semibold text-[#4A9B8E] mb-2">Défi</h4>
                    <p className="text-gray-300 font-nohemi">{story.challenge}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-nohemi font-semibold text-[#4A9B8E] mb-2">Solution</h4>
                    <p className="text-gray-300 font-nohemi">{story.solution}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-nohemi font-semibold text-[#4A9B8E] mb-4">Résultats Clés</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      {story.keyMetrics &&
                        story.keyMetrics.map((metric, idx) => (
                          <div key={idx} className="bg-[#1A3A35] rounded-xl p-4">
                            <div className="text-xl font-nohemi font-bold text-[#F5D63D] mb-1">{metric.value}</div>
                            <div className="text-sm text-gray-300 font-nohemi">{metric.label}</div>
                            <div className="text-xs text-gray-400 font-nohemi">{metric.period}</div>
                          </div>
                        ))}
                    </div>

                    {/* Original results display */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {story.results.map((result, idx) => (
                        <div key={idx} className="text-center bg-[#1A3A35] rounded-xl p-4">
                          <div className="text-2xl font-nohemi font-bold text-[#F5D63D] mb-1">{result.value}</div>
                          <div className="text-sm text-gray-300 font-nohemi">{result.metric}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-6">
                    <blockquote className="text-gray-300 font-nohemi italic mb-4">"{story.testimonial}"</blockquote>
                    <cite className="text-[#4A9B8E] font-nohemi font-semibold">— {story.author}</cite>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-12 bg-[#0F2A26]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-nohemi font-bold text-white mb-6">
            {t("successStories.cta.title")}
          </h2>
          <p className="text-xl text-gray-300 mb-8 font-nohemi">{t("successStories.cta.description")}</p>
          <button className="bg-[#F5D63D] hover:bg-[#E8B931] text-[#1A3A35] px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl">
            Commencer mon projet
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
