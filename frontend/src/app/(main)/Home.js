"use client"
import Tags from '@/components/Tags'
import React, { useState } from 'react'

import Tools from '@/components/Tool'
import { useSelector } from 'react-redux'


const list = ["All","Compress","Convert","Edit","Protect","Organize"]


const Home = () => {
  const toolList = useSelector((state) => state.tools.tools);
  const [activeTag, setActiveTag] = useState("All");
  const filteredTools = activeTag === "All" ? toolList : toolList.filter(tool => tool.tag === activeTag);

  return (
    <section className="h-screen p-2 overflow-x-hidden pb-20 bg-gray-200">
      <div className="pt-10 max-w-4xl w-full flex flex-col justify-center items-center mx-auto">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide text-gray-700 mb-4 text-center">
          Every tool you need to work with PDFs in one place
        </h1>
        <p className="text-gray-600 text-base md:text-lg font-normal tracking-normal text-center px-4">
          Every tool you need to use PDFs, at your fingertips. All are 100% FREE and easy to use! Merge, split, compress, convert, rotate, unlock and watermark PDFs with just a few clicks.
        </p>
        <div className="flex mt-6 flex-wrap justify-center gap-4 md:gap-6">
          {list.map((item,idx)=>(
          <Tags key={idx} tag={item} active={item===activeTag} onClick={() => setActiveTag(item)} />
        ))}
        </div>
          
          
      </div>
      {/* Render content based on activeTag */}
          <div className='grid md:grid-cols-4 grid-cols-1 gap-4 mt-8 max-w-6xl mx-auto px-2 md:px-0 overflow-y-auto'>
            {/*  Tools */}  
            {filteredTools.map((tool, index) => (
              <Tools key={index} tool={tool} />
            ))}

          </div>
    </section>
  )
}

export default Home