import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Nav() {
  const link = (to, label) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `relative transition-colors duration-300 ${
          isActive
            ? 'text-brand font-semibold after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-brand after:rounded-full'
            : 'text-gray-700 hover:text-brand hover:after:w-full'
        } after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-brand after:transition-all after:duration-300`
      }
    >
      {label}
    </NavLink>
  )

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo + Name */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-indigo-400 flex items-center justify-center text-white font-bold shadow-md">
            KS
          </div>
          <div className="font-semibold text-lg bg-gradient-to-r from-indigo-600 to-brand bg-clip-text text-transparent">
            Karthick Sakthivel R
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-6 text-sm font-medium">
          {link('/', 'Home')}
          {link('/about', 'About')}
          {link('/skills', 'Skills')}
          {link('/projects', 'Projects')}
          {link('/contact', 'Contact')}

          {/* Resume Button */}
          <a
            href="/resume.pdf"
            download
            className="ml-3 px-4 py-1.5 bg-gradient-to-r from-brand to-indigo-500 text-white rounded-md text-sm shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  )
}
