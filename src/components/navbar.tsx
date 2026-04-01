import { useState, useEffect } from 'react'
import { GoSun } from "react-icons/go"
import { MdWbSunny } from "react-icons/md"
import { FiMoon, FiMenu, FiX } from "react-icons/fi"
import { IoIosArrowDown } from "react-icons/io"

export default function Navbar() {
  const [isDark, setIsDark] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'dark') {
      setIsDark(true)
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  const toggleTheme = () => {
    const newDark = !isDark
    setIsDark(newDark)
    if (newDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  return (
    <nav className="bg-white dark:bg-gray-950 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <div className="flex items-center space-x-2">
            <MdWbSunny className="text-2xl text-green-500" />
            <a href="/" className="text-xl font-bold">
              <span className="text-gray-900 dark:text-white">Solar</span>
              <span className="text-green-500">Shift</span>
            </a>
          </div>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <li>
              <a href="/about" className="hover:text-black transition-colors duration-200 text-gray-700 dark:text-gray-400 dark:hover:text-white">
                About
              </a>
            </li>
            <li>
              <a href="/products" className="hover:text-black transition-colors duration-200 text-gray-700 dark:text-gray-400 dark:hover:text-white">
                Products
              </a>
            </li>

            {/* Services Dropdown */}
            <li className="relative">
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="flex items-center space-x-1 hover:text-black dark:hover:text-white transition-colors duration-200 text-gray-700 dark:text-gray-400"
              >
                <span>Services</span>
                <IoIosArrowDown className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-900 shadow-xl rounded-xl border border-gray-200 dark:border-gray-700 py-2 z-50">
                  {[
                    { href: '/services/residential', label: 'Residential Solar' },
                    { href: '/services/commercial', label: 'Commercial Solar' },
                    { href: '/services/battery', label: 'Battery Storage' },
                  ].map((item) => (
                    <a key={item.href} href={item.href}
                      className="block px-6 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 hover:text-black transition-all duration-200">
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </li>

            <li>
              <a href="/pricing" className="hover:text-black transition-colors duration-200 text-gray-700 dark:text-gray-400 dark:hover:text-white">Pricing</a>
            </li>
            <li>
              <a href="/blog" className="hover:text-black transition-colors duration-200 text-gray-700 dark:text-gray-400 dark:hover:text-white">Blog</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-black transition-colors duration-200 text-gray-700 dark:text-gray-400 dark:hover:text-white">Contact</a>
            </li>
          </ul>

          {/* Right side — desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-green-50 dark:hover:bg-gray-700 transition-all duration-200 border border-gray-200 dark:border-gray-600"
              aria-label="Toggle theme"
            >
              {isDark ? <GoSun className="w-5 h-5 text-yellow-500" /> : <FiMoon className="w-5 h-5 text-gray-700" />}
            </button>
            <a href="/calculator"
              className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors duration-200 text-sm font-medium">
              Get Free Quote
            </a>
          </div>

          {/* Right side — mobile (theme toggle + hamburger) */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-green-50 dark:hover:bg-gray-700 transition-all duration-200 border border-gray-200 dark:border-gray-600"
              aria-label="Toggle theme"
            >
              {isDark ? <GoSun className="w-5 h-5 text-yellow-500" /> : <FiMoon className="w-5 h-5 text-gray-700" />}
            </button>
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile menu — drops below header */}
      {isMobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
          <div className="px-4 py-3 flex flex-col space-y-1">
            {[
              { href: '/about', label: 'About' },
              { href: '/products', label: 'Products' },
              { href: '/pricing', label: 'Pricing' },
              { href: '/blog', label: 'Blog' },
              { href: '/contact', label: 'Contact' },
            ].map((item) => (
              <a key={item.href} href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className="px-3 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 hover:text-green-600 dark:hover:text-green-400 rounded-lg transition-all duration-200">
                {item.label}
              </a>
            ))}

            {/* Services accordion in mobile */}
            <div>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="w-full flex items-center justify-between px-3 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-lg transition-all duration-200"
              >
                <span>Services</span>
                <IoIosArrowDown className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isServicesOpen && (
                <div className="pl-4 flex flex-col space-y-1 mt-1">
                  {[
                    { href: '/services/residential', label: 'Residential Solar' },
                    { href: '/services/commercial', label: 'Commercial Solar' },
                    { href: '/services/battery', label: 'Battery Storage' },
                  ].map((item) => (
                    <a key={item.href} href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 rounded-lg transition-all duration-200">
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* CTA button */}
            <div className="pt-2 pb-1">
              <a href="/calculator"
                className="block w-full text-center px-4 py-2.5 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors duration-200 text-sm font-medium">
                Get Free Quote
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}