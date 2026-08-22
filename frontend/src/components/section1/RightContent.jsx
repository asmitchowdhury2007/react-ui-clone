import React from 'react'
import Card from './Card'

const RightContent = () => {
  return (
    <div  className='flex overflow-hidden gap-5 h-full w-3/4 bg-blue-400'>
      <Card />
      <Card />
      <Card />
    </div>
  )
}

export default RightContent
