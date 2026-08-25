import React from 'react'
import Card from './Card'


const RightContent = (props) => {
  return (
    <div  className='flex overflow-hidden gap-5 h-full w-3/4 bg-blue-400'>
      
      {props.users.map((element,index) => {
        
        return <Card users={element} count={index+1}/>
      })}
    </div>
  )
}

export default RightContent
