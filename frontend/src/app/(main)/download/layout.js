import React from 'react'
import ConvertFooter from '@/app/(main)/(convert)/ConvertFooter'

const layout = ({children}) => {
  return (
    <>
        {children}
    <ConvertFooter  />
    </>
  )
}

export default layout