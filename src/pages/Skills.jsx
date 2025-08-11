import React from 'react'

const data = [
  { name: 'Java', level: 95, tag: 'Expert' },
  { name: 'Spring Boot', level: 90, tag: 'Expert' },
  { name: 'ReactJS', level: 75, tag: 'Intermediate' },
  { name: 'MySQL', level: 88, tag: 'Expert' },
  { name: 'Docker', level: 65, tag: 'Intermediate' },
  { name: 'Python', level: 45, tag: 'Basic' },
]

export default function Skills() {
  const getTagColor = (tag) => {
    switch (tag) {
      case 'Expert': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Basic': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  }

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold mb-4">Skills</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {data.map(s => (
          <div 
            key={s.name} 
            className="bg-white/70 backdrop-blur-sm p-4 rounded-lg shadow-md flex items-center gap-4 hover:shadow-lg transition transform hover:scale-[1.02]"
          >
            <div className="flex-1">
              <div className="flex justify-between items-center mb-2">
                <div className="font-medium">{s.name}</div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${getTagColor(s.tag)}`}>
                  {s.tag}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full overflow-hidden">
                <div 
                  style={{ width: s.level + '%' }} 
                  className="h-2 rounded-full bg-gradient-to-r from-brand to-indigo-400 transition-all"
                ></div>
              </div>
            </div>
            <div className="w-14 text-right text-sm text-gray-700">{s.level}%</div>
          </div>
        ))}
      </div>
    </section>
  )
}
