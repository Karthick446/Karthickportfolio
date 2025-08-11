import React from 'react'

export default function About() {
  return (
    <section className="mt-8 bg-transparent">
      <h2 className="text-2xl font-semibold mb-4">About Me</h2>
      <div className="grid md:grid-cols-2 gap-6 items-start">
        
        {/* Left Side */}
        <div className="text-gray-800 bg-white/60 p-4 rounded-lg backdrop-blur-sm shadow-sm">
          <p>
            Motivated full-stack developer skilled in building scalable applications with expertise in 
            front-end and back-end technologies. Quick learner passionate about contributing to innovative 
            web and software development projects.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-gray-800">
            <li>
              <strong className="text-yellow-700 bg-yellow-100 px-2 py-0.5 rounded">
                Current Role:
              </strong>{' '}
              <span className="font-semibold text-gray-900">
                Software Developer Intern
              </span>{' '}
              — Hudson Agile Enterprises, Chennai{' '}
              <span className="text-xs text-gray-600">(July – Present)</span>
            </li>
            <li>
              <strong>Internship:</strong> Full Stack Java Developer — Brainovision / AICTE / Infosys Springboard
            </li>
            <li>
              <strong>Certifications:</strong> Core Java (Infosys Springboard), IoT Basics, Type Writing
            </li>
          </ul>
        </div>

        {/* Right Side */}
        <div className="bg-white/60 p-4 rounded-lg backdrop-blur-sm shadow-sm">
          <h3 className="font-semibold mb-2">Education</h3>
          <div className="text-sm text-gray-800 space-y-2">
            <div>
              <strong>MCA</strong> — C. Abdul Hakeem College (Sep 2023 – May 2025) • CGPA: 9.2
            </div>
            <div>
              <strong>BCA</strong> — C. Abdul Hakeem College (June 2020 – May 2023) • CGPA: 8.9
            </div>
            <div>
              <strong>HSC</strong> — Rathinagiri Bageerathan Matric Hr Sec School • 74%
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
