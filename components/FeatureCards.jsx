"use client"

import Image from "next/image"
import { useTranslation } from "../hooks/useTranslation"

export default function FeatureCards() {
  const { t } = useTranslation()

  const services = [
    {
      id: 1,
      title: t("features.marketing.title"),
      description: t("features.marketing.description"),
      image: "/card1.png",
      bgColor: "bg-gradient-to-br from-emerald-50 to-green-100",
    },
    {
      id: 2,
      title: t("features.development.title"),
      description: t("features.development.description"),
      image: "/card2.png",
      bgColor: "bg-gradient-to-br from-emerald-50 to-green-100",
    },
    {
      id: 3,
      title: t("features.branding.title"),
      description: t("features.branding.description"),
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
              className={`group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${service.bgColor} w-full flex flex-col h-[580px] group-hover:min-h-[580px] group-hover:h-auto`}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-t-xl transition-all duration-500 h-[450px] group-hover:h-[350px]">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              </div>

              {/* Content Container */}
              <div className="relative px-6 pt-4 pb-6 flex flex-col justify-start group-hover:justify-start transition-all duration-700 h-[130px] group-hover:h-auto group-hover:flex-1">
                {/* Title - Animation légèrement plus lente */}
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-[#1A3A35] leading-tight mb-4 text-left transition-all duration-500">
                    {service.title}
                  </h3>

                  {/* Description - Animation légèrement plus lente */}
                  <div className="overflow-hidden transition-all duration-600 max-h-0 group-hover:max-h-none">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-600 delay-200">
                      <p className="text-gray-700 text-sm leading-relaxed mb-8">{service.description}</p>
                    </div>
                  </div>
                </div>

                {/* Bottom section - Animation flèche légèrement plus lente */}
                <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-250 mt-auto pt-4">
                  <span className="text-xs text-gray-600 uppercase tracking-wide">{t("features.learnMore")}</span>
                  <div className="w-10 h-10 rounded-full bg-[#1A3A35] flex items-center justify-center flex-shrink-0 transition-transform duration-500 group-hover:scale-110">
                    <svg
                      className="w-5 h-5 text-white transition-transform duration-500 group-hover:translate-x-1"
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
              <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}