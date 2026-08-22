import React from 'react'
import { RiArrowRightLine } from 'react-icons/ri'

const Card = () => {
  return (
    <div className='h-full overflow-hidden relative w-80 rounded-4xl bg-red-300'>
      <img className="h-full w-full object-cover" src='https://images.unsplash.com/photo-1600317055848-1a78a8bf2fd0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGlyYW5nYXxlbnwwfHwwfHx8MA%3D%3D' alt=''/>
      <div className='px-3 h-full w-full absolute top-0 left-0 flex flex-col justify-between overflow-hidden'>
        <h2 className='rounded-full bg-white h-7 w-7 px-5 py-5 flex justify-center items-center text-2xl font-medium mt-1'>1</h2>
        <div>
            <p className='text-sm mb-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit neque, temporibus autem cupiditate id impedit, incidunt, repudiandae alias quos dolorem assumenda doloribus repellat aperiam natus facilis ratione? Velit, nisi dolore.</p>
            <div className='mb-5  flex justify-between '>
                <button className='rounded-full bg-blue-400  font-normal px-2 py-1'>Satisfied</button>
                <button className='rounded-full bg-blue-400  font-normal px-2 py-1'><RiArrowRightLine /></button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Card
