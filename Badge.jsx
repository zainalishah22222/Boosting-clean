import React from 'react'

function Badge({ children }) {
  return (
    <span className="px-2 py-1 text-sm bg-gray-200 rounded">{children}</span>
  )
}

export default Badge