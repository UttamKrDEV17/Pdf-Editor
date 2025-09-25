import React from 'react'

const Tags = ({tag="empty", active=false, onClick}) => {
  return (
    <div className={`border rounded-full px-4 py-1 text-md font-bold tracking-wide hover:border-gray-800 ${!active? 'border-gray-300 text-gray-600': 'border-gray-800 bg-gray-800 text-gray-200'}`} onClick={onClick}>
        {tag}
    </div>
  )
}

export default Tags