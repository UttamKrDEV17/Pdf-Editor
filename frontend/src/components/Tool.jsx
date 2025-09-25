import Link from 'next/link'
import React from 'react'

const Tools = ({tool}) => {
  return (
    <>
        <Link href={tool.route} className='border border-gray-300 rounded-2xl p-6 group hover:border-gray-800 bg-gray-100'>
            <div className='group-hover:scale-105 transition-all duration-200 cursor-pointer'>
                {tool.icon}
            </div>
            <h3 className='font-semibold text-xl mt-4 text-gray-800'>{tool.name}</h3>
            <p className='font-normal text-sm mt-4 text-gray-500 leading-relaxed md:pb-6'>{tool.description}</p>
        </Link>
    </>
  )
}

export default Tools