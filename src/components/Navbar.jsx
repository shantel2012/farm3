import React, { useState, useRef, useEffect } from 'react'
import { FiPhoneCall, FiSearch, FiChevronDown } from 'react-icons/fi'
import { Phone } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const navLinks = [
    { href: '/services', label: 'Services' },
    { href: '/#products', label: 'Products' },
    { href: '/#why', label: 'Why Us' },
    { href: '/#testimonials', label: 'Testimonials' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <header className=" absolute left-0 right-0 top-0 z-50 bg-transparent">
      <div className="px-4 sm:px-6 lg:px-10 relative">
        {/* ✅ White curved background with lower z-index */}
        <div className="absolute top-0 right-0 h-[80px] w-[190px] rounded-bl-[56px] bg-[#f7f7ed] z-0" />

        {/* ✅ Navbar content */}
        <div className="flex h-16 items-center justify-between text-white relative z-10">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Farm logo"
              className="h-10 w-auto object-contain"
            />
          </a>

          {/* Center nav */}
          <nav className="hidden md:flex items-center justify-center gap-6 text-sm font-medium">
            <a
              href="/"
              className="relative flex items-center gap-1.5 pl-3 transition-colors hover:text-amber-200 before:absolute before:left-0 before:top-1/2 before:h-1.5 before:w-1.5 before:-translate-y-1/2 before:transform before:rounded-full before:bg-amber-300 before:content-['']"
            >
              Home
            </a>
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative inline-flex items-center gap-1.5 pl-3 transition-colors hover:text-amber-200 before:absolute before:left-0 before:top-1/2 before:h-1.5 before:w-1.5 before:-translate-y-1/2 before:transform before:rounded-full before:bg-amber-300 before:content-['']"
                aria-expanded={isOpen}
                aria-haspopup="true"
              >
                Pages
                <FiChevronDown
                  size={14}
                  aria-hidden
                  className={`mt-0.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              <div
                className={`absolute left-0 top-full mt-3 w-44 overflow-hidden rounded-lg bg-white text-green-900 shadow-lg ring-1 ring-black/5 transition-all duration-150 ${
                  isOpen
                    ? 'visible translate-y-0 opacity-100'
                    : 'invisible -translate-y-2 opacity-0'
                }`}
              >
                <a
                  href="/about"
                  className="block px-4 py-2 hover:bg-amber-50"
                  onClick={() => setIsOpen(false)}
                >
                  About
                </a>
                <a
                  href="/history"
                  className="block px-4 py-2 hover:bg-amber-50"
                  onClick={() => setIsOpen(false)}
                >
                  Our History
                </a>
                <a
                  href="/team"
                  className="block px-4 py-2 hover:bg-amber-50"
                  onClick={() => setIsOpen(false)}
                >
                  Team Member
                </a>
                <a
                  href="/faq"
                  className="block px-4 py-2 hover:bg-amber-50"
                  onClick={() => setIsOpen(false)}
                >
                  FAQ
                </a>
              </div>
            </div>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative inline-flex items-center gap-1.5 pl-3 transition-colors hover:text-amber-200 before:absolute before:left-0 before:top-1/2 before:h-1.5 before:w-1.5 before:-translate-y-1/2 before:transform before:rounded-full before:bg-amber-300 before:content-['']"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-5">
            <div className="flex items-center space-x-2 text-white">
              <div className="bg-yellow-400/20 p-2 rounded-full">
                <Phone size={16} className="text-yellow-400" />
              </div>
              <div className="leading-tight">
                <p className="text-xs">Call us now</p>
                <p className="text-sm font-semibold">+263 456 891 45</p>
              </div>
            </div>
            <button className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-green-900 shadow-lg shadow-black/10 transition-transform hover:-translate-y-0.5">
              <FiSearch size={16} aria-hidden />
              <span className="sr-only">Search</span>
            </button>

            {/* ✅ Button on top of white div */}
            <a
              href="/contact"
              className="relative z-10 inline-flex items-center gap-2 rounded-full bg-amber-300 px-5 py-2.5 font-semibold text-green-900 transition-colors hover:bg-amber-200"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}




