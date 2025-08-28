"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import React from "react"

// Utility function to combine classNames
const cn = (...classes) => {
  return classes.filter(Boolean).join(" ")
}

// Main Navbar Component
export const Navbar = ({ children, className }) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setVisible(true)
      } else {
        setVisible(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className={cn("fixed inset-x-0 top-6 z-50 w-full", className)}>
      {React.Children.map(children, (child) =>
        React.isValidElement(child) ? React.cloneElement(child, { visible }) : child,
      )}
    </div>
  )
}

// Desktop Navbar Body
export const NavBody = ({ children, className, visible }) => {
  return (
    <div
      style={{
        backdropFilter: visible ? "blur(10px)" : "none",
        boxShadow: visible
          ? "0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.04), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset"
          : "none",
        width: visible ? "90%" : "95%",
        transition: "all 0.3s ease",
      }}
      className={cn(
        "relative z-[60] mx-auto hidden w-full max-w-7xl flex-row items-center justify-between self-start rounded-full bg-[#1A3A35]/95 px-6 py-3 lg:flex border border-white/10",
        visible && "bg-[#1A3A35]/98",
        className,
      )}
    >
      {children}
    </div>
  )
}

// Navigation Items
export const NavItems = ({ items, className, onItemClick }) => {
  const [hovered, setHovered] = useState(null)

  return (
    <div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "absolute inset-0 hidden flex-1 flex-row items-center justify-center space-x-2 text-sm font-medium text-gray-300 transition duration-200 hover:text-white lg:flex lg:space-x-2",
        className,
      )}
    >
      {items.map((item, idx) => (
        <a
          onMouseEnter={() => setHovered(idx)}
          onClick={onItemClick}
          className="relative px-4 py-2 text-gray-300 hover:text-white font-nohemi transition-colors"
          key={`link-${idx}`}
          href={item.link}
        >
          {hovered === idx && (
            <div className="absolute inset-0 h-full w-full rounded-full bg-white/10 transition-all duration-200" />
          )}
          <span className="relative z-20">{item.name}</span>
        </a>
      ))}
    </div>
  )
}

// Mobile Navigation
export const MobileNav = ({ children, className, visible }) => {
  return (
    <div
      style={{
        backdropFilter: visible ? "blur(10px)" : "none",
        boxShadow: visible
          ? "0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.04), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset"
          : "none",
        width: visible ? "90%" : "95%",
        borderRadius: "2rem",
        transition: "all 0.3s ease",
      }}
      className={cn(
        "relative z-50 mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col items-center justify-between bg-[#1A3A35]/95 px-4 py-3 lg:hidden border border-white/10",
        visible && "bg-[#1A3A35]/98",
        className,
      )}
    >
      {children}
    </div>
  )
}

// Mobile Navigation Header
export const MobileNavHeader = ({ children, className }) => {
  return <div className={cn("flex w-full flex-row items-center justify-between", className)}>{children}</div>
}

// Mobile Navigation Menu
export const MobileNavMenu = ({ children, className, isOpen, onClose }) => {
  return (
    <div>
      {isOpen && (
        <div
          style={{
            opacity: isOpen ? 1 : 0,
            transform: isOpen ? "translateY(0)" : "translateY(-20px)",
            transition: "all 0.3s ease",
          }}
          className={cn(
            "absolute inset-x-0 top-16 z-50 flex w-full flex-col items-start justify-start gap-4 rounded-2xl bg-[#0F2A26] px-6 py-8 border border-white/10",
            className,
          )}
        >
          {children}
        </div>
      )}
    </div>
  )
}

// Mobile Navigation Toggle
export const MobileNavToggle = ({ isOpen, onClick }) => {
  return isOpen ? (
    <X className="text-white cursor-pointer w-6 h-6" onClick={onClick} />
  ) : (
    <Menu className="text-white cursor-pointer w-6 h-6" onClick={onClick} />
  )
}

// Navbar Logo
export const NavbarLogo = () => {
  return (
    <a href="/" className="relative z-20 flex items-center space-x-2 px-2 py-1">
      <img src="/logow.webp" alt="The Slogan Hub Agency" className="h-10 md:h-12 w-auto object-contain" />
    </a>
  )
}

// Navbar Button
export const NavbarButton = ({
  href,
  as: Tag = "button",
  children,
  className,
  variant = "primary",
  onClick,
  ...props
}) => {
  const baseStyles =
    "px-4 py-2 rounded-full font-bold text-sm relative cursor-pointer hover:-translate-y-0.5 transition duration-200 inline-block text-center"

  const variantStyles = {
    primary: "bg-[#F5D63D] hover:bg-[#E8B931] text-black shadow-md font-bold",
    secondary: "bg-transparent text-gray-300 hover:text-white hover:bg-white/10 font-bold",
  }

  return (
    <Tag
      href={href || undefined}
      onClick={onClick}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Tag>
  )
}
