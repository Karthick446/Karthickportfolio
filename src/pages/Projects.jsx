import React from 'react'

const items = [
  { 
    title: 'CineVision Microservice Project', 
    desc: 'Microservices-based architecture with REST APIs, Kafka messaging, Spring Boot & MySQL.', 
    tech: 'Java, Spring Boot, React, MySQL, Kafka',
    link: 'https://github.com/Karthick446/cinivision-microservice'
  },
  { 
    title: 'Employee Management System', 
    desc: 'Full-stack CRUD app with React frontend and Spring Boot backend.', 
    tech: 'Java, Spring Boot, React, MySQL',
    link: 'https://github.com/Karthick446/Fullstack-Java-CRUD'
  },
  { 
    title: 'Depression Detection App', 
    desc: 'AI-powered Android app (ML backend in Python/Flask) for mental health prediction.', 
    tech: 'Python, Flask, Android, ML',
    link: 'https://github.com/Karthick446/Loginsite-React-Springboot'
  }
]

export default function Projects() {
  return (
    <section className="mt-8 bg-transparent">
      <h2 className="text-2xl font-semibold mb-4">Projects</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {items.map(it => (
          <div 
            key={it.title} 
            className="bg-white/70 backdrop-blur-sm p-5 rounded-xl shadow-md hover:shadow-xl transition transform hover:scale-105"
          >
            <h3 className="font-semibold text-lg text-gray-900">{it.title}</h3>
            <p className="text-sm text-gray-700 mt-2">{it.desc}</p>
            <div className="mt-3 text-xs text-gray-600">
              <strong>Tech:</strong> {it.tech}
            </div>

            {/* GitHub Link */}
            <a 
              href={it.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block mt-4 px-3 py-1.5 text-sm bg-gray-900 text-white rounded-full shadow hover:bg-gray-800 transition"
            >
              🔗 View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
