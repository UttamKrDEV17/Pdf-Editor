'use client'
import Link from 'next/link'
import React, { cloneElement } from 'react'

const LinkButton = ({tool}) => {
  return (

    <Link href={"/"+tool.route} className='flex group items-center hover:bg-gray-200 bg-gray-100 px-4 py-2 relative'>
        <p className='group-hover:shadow-lg p-2 rounded'>{cloneElement(tool.icon,{w:24,h:24})}</p>
        <p className='text-xs ml-2 font-medium'>{tool.name}</p>
        <div className='absolute right-5'>
          <svg width="13" height="12" fill="none" xmlns="http://www.w3.org/2000/svg" className="chained__list__link__arrow"><path d="M9.334 5.997a.51.51 0 0 0-.043-.207.542.542 0 0 0-.135-.179L4.291 1.155A.554.554 0 0 0 3.898 1a.6.6 0 0 0-.288.07.52.52 0 0 0-.276.454c0 .142.053.267.16.374l4.803 4.41v-.616l-4.804 4.41a.504.504 0 0 0-.159.374c0 .1.025.19.074.27.049.077.116.139.202.185a.6.6 0 0 0 .288.069.607.607 0 0 0 .221-.04.581.581 0 0 0 .178-.115l4.86-4.456a.533.533 0 0 0 .177-.392Z" fill="currentColor"></path></svg>
        </div>
    </Link>
  )
}

export default LinkButton