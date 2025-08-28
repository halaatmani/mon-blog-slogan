"use client"

import Image from "next/image"

export default function FeatureCards() {
  const services = [
    {
      id: 1,
      title: "Stratégie & Marketing Digital",
      description:
        "Nous transformons les données en stratégies et les clics en clients grâce à la création de contenu, la publicité et la gestion de vos réseaux sociaux.",
      image: "/card1.png",
      bgColor: "bg-gradient-to-br from-emerald-50 to-green-100",
    },
    {
      id: 2,
      title: "Développement Web & Mobile",
      description:
        "Nous créons des expériences digitales rapides, sécurisées et intuitives qui offrent une navigation fluide et maximisent vos conversions.",
      image: "/card2.png",
      bgColor: "bg-gradient-to-br from-emerald-50 to-green-100",
    },
    {
      id: 3,
      title: "Branding & Identité Visuelle",
      description:
        "Dans un marché saturé, une marque forte est un avantage concurrentiel. Nous bâtissons une identité mémorable qui inspire confiance, communique vos valeurs et vous démarque.",
      image: "/card3.png",
      bgColor: "bg-gradient-to-br from-emerald-50 to-green-100",
    },
  ]

  return (
    <section className="bg-white text-gray-900 py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className={`group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-[2000ms] transform hover:-translate-y-2 ${service.bgColor} w-full flex flex-col h-[713px] group-hover:min-h-[713px] group-hover:h-auto`}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-t-xl transition-all duration-[2000ms] h-[600px] group-hover:h-[500px]">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              </div>

              {/* Content Container - Espace vert */}
              <div className="relative px-6 pt-2 pb-6 flex flex-col justify-start group-hover:justify-start transition-all duration-[2000ms] h-[113px] group-hover:h-auto group-hover:flex-1">
                {/* Title - Presque en haut de l'espace vert */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[#1A3A35] leading-tight mb-4 text-center transition-all duration-[2000ms]">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <div className="overflow-hidden transition-all duration-[2000ms] max-h-0 group-hover:max-h-none">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-[2000ms]">
                      <p className="text-gray-700 text-sm leading-relaxed mb-8">{service.description}</p>
                    </div>
                  </div>
                </div>

                {/* Bottom section - Fixed at bottom */}
                <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-[500ms] mt-auto pt-4">
                  <span className="text-xs text-gray-600 uppercase tracking-wide">Learn more</span>
                  <div className="w-10 h-10 rounded-full bg-[#1A3A35] flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-[230ms]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
