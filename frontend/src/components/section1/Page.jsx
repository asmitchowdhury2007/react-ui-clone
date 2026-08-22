import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page = () => {
  return (
    <div className='px-14 py-6 flex items-center gap-10 bg-red-400 h-[91vh]'>
      <LeftContent />
      <RightContent />
    </div>
  )
}

export default Page
