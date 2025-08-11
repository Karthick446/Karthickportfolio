import React from 'react'
import { FaEnvelope, FaPhoneAlt, FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Contact() {
  return (
    <section className="mt-8 bg-transparent">
      <h2 className="text-2xl font-semibold mb-4">Contact</h2>
      <div className="grid md:grid-cols-2 gap-6">

        {/* Contact Info */}
        <div className="bg-white/60 backdrop-blur-sm p-4 rounded-lg shadow-sm">
          <h3 className="font-medium">Get in touch</h3>
          <p className="text-sm text-gray-800 mt-2">
            Reach out for internships, freelance, or full-time roles.
          </p>
          <ul className="mt-4 text-sm text-gray-800 space-y-3">
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-brand text-lg" />
              <a
                className="text-brand font-medium"
                href="mailto:karthicksakthivel446@gmail.com"
              >
                karthicksakthivel446@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <FaPhoneAlt className="text-brand text-lg" />
              <span>9345984764</span>
            </li>
            <li className="flex items-center gap-2">
              <FaGithub className="text-brand text-lg" />
              <a
                className="text-brand font-medium"
                href="https://github.com/Karthick446"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/Karthick446
              </a>
            </li>
            <li className="flex items-center gap-2">
              <FaLinkedin className="text-brand text-lg" />
              <a
                className="text-brand font-medium"
                href="https://www.linkedin.com/in/karthick-r-5a772633a"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/karthick-r-5a772633a
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <div className="bg-white/60 backdrop-blur-sm p-4 rounded-lg shadow-sm">
          <h3 className="font-medium">Message Me</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              alert('This is a demo form. Configure a backend or serverless function to receive messages.')
            }}
            className="mt-3 space-y-3"
          >
            <input
              required
              className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-brand"
              placeholder="Your name"
            />
            <input
              required
              type="email"
              className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-brand"
              placeholder="Your email"
            />
            <textarea
              required
              className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-brand"
              rows="4"
              placeholder="Message"
            ></textarea>
            <button
              className="px-4 py-2 bg-brand text-white rounded-md shadow hover:scale-105 transition transform"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  )
}
