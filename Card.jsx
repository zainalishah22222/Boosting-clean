import React from 'react'

function Card({ children }) {
  return (
    <div className="p-4 bg-white rounded shadow">
      {children}
    </div>
  )
}

export default Card