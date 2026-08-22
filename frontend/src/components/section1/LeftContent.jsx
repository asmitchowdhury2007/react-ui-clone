import React from 'react'
import { RiArrowRightUpLine } from 'react-icons/ri'

const LeftContent = () => {
  return (
    <div className='flex flex-col justify-between h-full w-1/3 bg-blue-400 '>
      <div className='py-5 px-5'>
        <h4 className='mb-10 text-5xl font-bold'>Prospective <br /> Customer <br />segmentation</h4>
        <p className='text-lg'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis aliquid maiores eius ex ipsa, nostrum molestiae reiciendis ducimus magnam, asperiores cupiditate omnis ipsum animi quae nesciunt? Beatae exercitationem ipsam autem.</p>
      </div>
      <div className='py-5 px-5'>
        <RiArrowRightUpLine size={40}/>
      </div>
    </div>
  )
}

export default LeftContent
