import React from 'react'
import ConvertFooter from './ConvertFooter'

const layout = ({children}) => {
  return (
    <div className='bg-gray-200'>
        {children}
    <ConvertFooter  />
    </div>
  )
}

export default layout