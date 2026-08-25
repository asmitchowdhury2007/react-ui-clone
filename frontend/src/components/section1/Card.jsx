import React from 'react'
import { RiArrowRightLine } from 'react-icons/ri'

const Card = (props) => {

  return (
    <div className='h-full overflow-hidden relative w-80 rounded-4xl bg-red-300'>
      <img className="h-full w-full object-cover" src={props.users.image} alt=''/>
      <div className='px-3 h-full w-full absolute top-0 left-0 flex flex-col justify-between overflow-hidden'>
        <h2 className='rounded-full bg-white h-7 w-7 px-5 py-5 flex justify-center items-center text-2xl font-medium mt-1'>{props.count}</h2>
        <div>
            <p className='text-sm mb-2 text-white'>{props.users.about}</p>
            <div className='mb-5  flex justify-between '>
                <button className='rounded-full bg-blue-400  font-normal px-2 py-1'>{props.users.tag}</button>
                <button className='rounded-full bg-blue-400  font-normal px-2 py-1'><RiArrowRightLine /></button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Card
