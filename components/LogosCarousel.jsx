'use client'
import { useEffect, useState } from 'react'

export default function LogosCarousel() {
  const logos = [
    "1.png", "2.png", "3.png", "4.png", "5.png", 
    "6.png", "7.png", "8.png", "9.png", "10.png",
    "11.png", "12.png", "13.png", "14.png", "15.png",
    "16.png", "17.png", "18.png"
  ]

  // Duplicate logos for seamless scrolling
  const duplicatedLogos = [...logos, ...logos]
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="bg-[#1A3A35] py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-nohemi font-bold text-white mb-4">
            Ils nous font confiance
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Nous sommes fiers de collaborer avec des entreprises leaders dans divers secteurs. Leur succès est aussi le nôtre.
          </p>
        </div>

        {/* Infinite Scroll Carousel - 2 lignes */}
        <div className="relative overflow-hidden space-y-6">
          {/* Première ligne - défilement vers la droite */}
          <div 
            className="flex space-x-8 animate-scroll"
            style={{
              animation: 'scroll 30s linear infinite',
              width: 'fit-content'
            }}
          >
            {duplicatedLogos.slice(0, 18).map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-32 h-20 md:w-40 md:h-24 flex items-center justify-center hover:scale-105 transition-all duration-300 cursor-pointer group"
              >
                <img 
                  src={`/${logo}`} 
                  alt={`Logo ${logo}`} 
                  className="max-w-full max-h-full object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>

          {/* Deuxième ligne - défilement vers la gauche */}
          <div 
            className="flex space-x-8 animate-scroll-reverse"
            style={{
              animation: 'scroll-reverse 35s linear infinite',
              width: 'fit-content'
            }}
          >
            {duplicatedLogos.slice(18, 36).map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-32 h-20 md:w-40 md:h-24 flex items-center justify-center hover:scale-105 transition-all duration-300 cursor-pointer group"
              >
                <img 
                  src={`/${logo}`} 
                  alt={`Logo ${logo}`} 
                  className="max-w-full max-h-full object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>
          
          {/* Gradient overlays for smooth fade effect */}
          <div className="absolute left-0 top-0 w-16 h-full bg-gradient-to-r from-[#1A3A35] to-transparent pointer-events-none"></div>
          <div className="absolute right-0 top-0 w-16 h-full bg-gradient-to-l from-[#1A3A35] to-transparent pointer-events-none"></div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-white/10">
          <div className={`text-center transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            <div className="text-3xl md:text-4xl font-bold text-[#F5D63D] mb-2 hover:scale-110 transition-transform duration-300">100+</div>
            <div className="text-gray-300 text-sm">Clients satisfaits</div>
          </div>
          <div className={`text-center transform transition-all duration-700 delay-100 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            <div className="text-3xl md:text-4xl font-bold text-[#F5D63D] mb-2 hover:scale-110 transition-transform duration-300">500+</div>
            <div className="text-gray-300 text-sm">Projets livrés</div>
          </div>
          <div className={`text-center transform transition-all duration-700 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            <div className="text-3xl md:text-4xl font-bold text-[#F5D63D] mb-2 hover:scale-110 transition-transform duration-300">5★</div>
            <div className="text-gray-300 text-sm">Note moyenne</div>
          </div>
          <div className={`text-center transform transition-all duration-700 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            <div className="text-3xl md:text-4xl font-bold text-[#F5D63D] mb-2 hover:scale-110 transition-transform duration-300">24h</div>
            <div className="text-gray-300 text-sm">Temps de réponse</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes scroll-reverse {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }

        .animate-scroll-reverse:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}