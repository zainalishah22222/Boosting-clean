import React from 'react'
import { features } from '../mockData'

function FeaturesSection() {
  return (
    <section className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
      {features.map((f) => (
        <div key={f.id} className="p-6 bg-white rounded shadow">
          <h3 className="text-xl font-semibold">{f.title}</h3>
          <p className="text-gray-600">{f.description}</p>
        </div>
      ))}
    </section>
  )
}

export default FeaturesSection