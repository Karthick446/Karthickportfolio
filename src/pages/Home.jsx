import React from 'react'
import { ReactTyped } from 'react-typed' 

export default function Home() {
  return (
    <section className="min-h-screen grid md:grid-cols-2 gap-8 items-center px-8 bg-transparent">
      {/* Left Side */}
      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          Hi, I'm{' '}
          <span className="text-brand">
            <ReactTyped
              strings={[
                'Karthick',
                'a Software Developer',
              ]}
              typeSpeed={80}
              backSpeed={40}
              backDelay={1500}
              loop
            />
          </span>
        </h1>

        <p className="text-gray-800 max-w-lg bg-white/60 p-3 rounded-lg shadow-sm">
          Full Stack Java Developer — MCA graduate with hands-on experience building microservices,
          full-stack apps, and AI-assisted mobile tools. I build clean, maintainable code and love
          solving problems.
        </p>

        <div className="flex items-center gap-4 mt-4">
          <a
            href="/projects"
            className="px-5 py-2 bg-brand text-white rounded-full shadow hover:scale-105 transition transform"
          >
            View Projects
          </a>
          <a
            href="/resume.pdf"
            download
            className="px-5 py-2 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-50"
          >
            Download Resume
          </a>
        </div>

        <div className="mt-6 flex gap-4">
          <div className="bg-white/80 p-4 rounded-lg shadow-sm">
            <div className="text-sm text-gray-500">Projects</div>
            <div className="font-semibold text-lg">10+</div>
          </div>
          <div className="bg-white/80 p-4 rounded-lg shadow-sm">
            <div className="text-sm text-gray-500">Degree</div>
            <div className="font-semibold text-lg">MCA</div>
          </div>
          <div className="bg-white/80 p-4 rounded-lg shadow-sm">
            <div className="text-sm text-gray-500">Location</div>
            <div className="font-semibold text-lg">Ranipet, TN</div>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex justify-center">
        <div className="w-72 h-72 rounded-3xl bg-white/50 backdrop-blur-sm p-6 flex items-center justify-center shadow-lg">
          <img
            src="/me.jpg"
            alt="Karthick"
            className="w-48 h-48 rounded-full border-4 border-white shadow-xl object-cover"
          />
        </div>
      </div>
    </section>
  )
}
