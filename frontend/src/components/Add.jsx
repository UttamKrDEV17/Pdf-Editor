"use client"
import React, { useRef } from 'react'

const Add = ({number=0,onFilesAdd,acceptType="application/pdf"}) => {
    const fileInputRef = useRef(null);
    const handleButtonClick = () => {
        fileInputRef.current.click();
    }

    const handleFileChange = (e) => {
        if(onFilesAdd){
            onFilesAdd(e.target.files);
        }
        e.target.value="";
    }



  return (
    <div className='relative group cursor-pointer'>
        <div className='absolute z-10 border-2 border-gray-800 bg-gray-400 rounded-full flex items-center justify-center min-w-5 min-h-3 text-[10px] text-gray-50 font-semibold -top-1 -left-1.5'>
            {number}
        </div>
        <button className='bg-gray-800 text-white p-3 shadow-md shadow-gray-500 rounded-full cursor-pointer' type='button' onClick={handleButtonClick} aria-label='Upload files'>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" strokeLinecap="round" strokeWidth="2" stroke="#fff" fill="none" strokeLinejoin="round"><desc>Upload your file and transform it.</desc><path d="M10 1.833v16.333"></path><path d="M1.833 10h16.333"></path></svg>
        </button>
        <input 
            type='file'
            ref={fileInputRef}
            onChange={handleFileChange}
            className='hidden'
            accept={acceptType}
            multiple
        />
        <div className='absolute right-full top-1/2 -translate-y-1/2 group-hover:flex hidden bg-transparent z-10  flex-row-reverse'>
            <div className='w-0 h-0 border-t-8 border-b-8 border-l-8 border-transparent border-l-gray-500 pr-3 flex m-auto'></div>
            <div className='bg-gray-500 py-1 px-2 text-nowrap text-gray-50 rounded font-semibold text-sm'> 
                Add more files
            </div>  
        </div>
    </div>
    
  )
}

export default Add