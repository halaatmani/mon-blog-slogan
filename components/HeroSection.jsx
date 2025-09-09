"use client"

import { Check, X, Users, Rocket, Clock, Briefcase } from "lucide-react"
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
} from "./NavBar"
import FeatureCards from "./FeatureCards"
import LogosCarousel from "./LogosCarousel"
import Footer from "./footer"
import { useTranslation } from "../hooks/useTranslation"

export default function HeroSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { t } = useTranslation()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const navItems = [
    { name: t("nav.services"), link: "/services" },
    { name: t("nav.successStories"), link: "/success-stories" },
    { name: t("nav.blog"), link: "/blog" },
    { name: t("nav.resources"), link: "/ressources" },
    { name: t("nav.about"), link: "/about" },
  ]

  // Données du tableau de comparaison avec traductions
  const comparisonData = [
    {
      category: t("comparison.categories.theSloganHub"),
      description: t("comparison.categories.theSloganHubDesc"),
      icon: null,
      isHighlighted: true,
      values: [true, true, true, true, true],
    },
    {
      category: t("comparison.categories.internalTeam"),
      description: t("comparison.categories.internalTeamDesc"),
      icon: Users,
      isHighlighted: false,
      values: [false, false, true, true, false],
    },
    {
      category: t("comparison.categories.agencies"),
      description: t("comparison.categories.agenciesDesc"),
      icon: Rocket,
      isHighlighted: false,
      values: [false, false, true, true, false],
    },
    {
      category: t("comparison.categories.freelancers"),
      description: t("comparison.categories.freelancersDesc"),
      icon: Clock,
      isHighlighted: false,
      values: [false, false, true, true, true],
    },
    {
      category: t("comparison.categories.aiTools"),
      description: t("comparison.categories.aiToolsDesc"),
      icon: Briefcase,
      isHighlighted: false,
      values: [false, false, true, true, false],
    },
  ]

  const columnHeaders = t("comparison.headers")

  return (
    <div className="min-h-screen bg-[#1A3A35] text-white">
      {/* Navbar */}
      <Navbar>
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} onItemClick={() => {}} />
          <div className="flex items-center space-x-4">
            <NavbarButton variant="primary" className="font-bold">
              {t("nav.bookCall")}
            </NavbarButton>
          </div>
        </NavBody>

        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle isOpen={isMenuOpen} onClick={toggleMenu} />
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

      {/* Hero Content */}
      <div className="flex items-center justify-center min-h-screen px-6 pt-20 relative">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <h1 className="font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight tracking-tight">
            <span className="text-white font-bold">{t("hero.title")} </span>
            <br />
            <span className="text-[#4A9B8E] font-semibold text-3xl sm:text-6xl md:text-5xl lg:text-7xl xl:text-8xl">
              {t("hero.subtitle")}
            </span>
            <sup className="text-base md:text-lg lg:text-xl font-normal">™</sup>
          </h1>

          <div className="max-w-3xl mx-auto">
            <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed font-normal">
              {t("hero.description")}
            </p>
          </div>

          <div className="pt-8">
            <button className="bg-[#F5D63D] hover:bg-[#E8B931] text-black font-bold text-base md:text-lg px-8 md:px-10 py-3 md:py-4 h-auto rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 hover:-translate-y-1 focus:ring-4 focus:ring-[#F5D63D]/50">
              {t("hero.cta")}
            </button>
          </div>

          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
            <p className="text-xs md:text-sm text-gray-400 font-medium text-center">
              {t("hero.trustedBy")}
            </p>
          </div>
        </div>
      </div>

      {/* FeatureCards Component */}
      <FeatureCards />

      {/* LogosCarousel Component */}
      <LogosCarousel />

      {/* Comparison Table Section */}
      <section className="bg-[#1A3A35] py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t("comparison.title")}</h2>
            <p className="text-gray-300 text-lg md:text-xl max-w-4xl mx-auto">
              {t("comparison.description")}
            </p>
          </div>

          {/* Comparison Table */}
          <div className="bg-[#0F2A26] rounded-3xl overflow-hidden border border-white/10">
            {/* Column Headers - Hidden on mobile, visible on desktop */}
            <div className="hidden lg:grid lg:grid-cols-7 gap-4 py-6 px-8 border-b border-white/10">
              <div className="col-span-2"></div>
              {columnHeaders.map((header, index) => (
                <div key={index} className="text-center">
                  <span className="text-base font-bold text-white">{header}</span>
                </div>
              ))}
            </div>

            {/* Comparison Rows */}
            {comparisonData.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className={`${
                  row.isHighlighted
                    ? "bg-gradient-to-r from-[#F5D63D] to-[#E8B931] rounded-2xl mx-4 my-2 shadow-lg"
                    : "bg-[#0F2A26]"
                } ${rowIndex !== comparisonData.length - 1 && !row.isHighlighted ? "border-b border-white/10" : ""}`}
              >
                <div className={`grid lg:grid-cols-7 gap-4 ${row.isHighlighted ? "p-8 lg:p-10" : "p-6 lg:p-8"}`}>
                  {/* Category and Description */}
                  <div className="lg:col-span-2">
                    <div className="flex flex-col items-start space-y-3">
                      {/* Icône et titre sur la même ligne */}
                      <div className="flex items-center space-x-3 w-full">
                        {row.icon && (
                          <div className="flex-shrink-0 w-12 h-12 bg-[#1A3A35] rounded-2xl flex items-center justify-center">
                            <row.icon className="w-6 h-6 text-gray-300" />
                          </div>
                        )}
                        <h3
                          className={`text-lg font-bold flex items-center ${
                            row.isHighlighted ? "text-[#1A3A35]" : "text-white"
                          }`}
                        >
                          {row.category === "The Slogan Hub" || row.category.includes("Slogan") ? (
                            <span className="inline-block flex-shrink-0">
                              <img src="/logow.webp" alt="The Slogan Hub Logo" className="w-24 h-24 object-contain" />
                            </span>
                          ) : (
                            <span>{row.category}</span>
                          )}
                        </h3>
                      </div>

                      {/* Description en dessous */}
                      <div className="w-full">
                        <p
                          className={`text-sm leading-relaxed ${
                            row.isHighlighted ? "text-[#1A3A35]/80" : "text-gray-400"
                          }`}
                        >
                          {row.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Values - Mobile: Show as list, Desktop: Show as grid */}
                  <div className="lg:col-span-5">
                    {/* Mobile Layout */}
                    <div className="lg:hidden space-y-4 mt-4">
                      {columnHeaders.map((header, index) => (
                        <div key={index} className="flex items-center justify-between py-2">
                          <span
                            className={`text-sm font-medium ${row.isHighlighted ? "text-[#1A3A35]" : "text-gray-300"}`}
                          >
                            {header}
                          </span>
                          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10">
                            {row.values[index] ? (
                              <Check
                                className={`w-5 h-5 ${row.isHighlighted ? "text-[#1A3A35]" : "text-[#4A9B8E]"}`}
                                strokeWidth={3}
                              />
                            ) : (
                              <X className="w-5 h-5 text-red-400" strokeWidth={3} />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden lg:grid lg:grid-cols-5 gap-4 items-center h-full">
                      {row.values.map((value, index) => (
                        <div key={index} className="flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                            {value ? (
                              <Check
                                className={`w-7 h-7 ${row.isHighlighted ? "text-[#1A3A35]" : "text-[#4A9B8E]"}`}
                                strokeWidth={3}
                              />
                            ) : (
                              <X className="w-7 h-7 text-red-400" strokeWidth={3} />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <button className="bg-[#F5D63D] hover:bg-[#E8B931] text-[#1A3A35] px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl">
              {t("comparison.cta")}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}