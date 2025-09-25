import React from 'react'

const ConvertFooter = () => {
  return (
    <div className='w-full bg-gray-50 fixed bottom-0 z-50 py-4 pl-8 text-sm border-t border-gray-200'>
        <p>&copy; {new Date().getFullYear()} PDF-Editor. All rights reserved.</p>
    </div>
  )
}

export default ConvertFooter