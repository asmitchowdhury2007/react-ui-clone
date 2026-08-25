import React from 'react'
import Navbar from "./Navbar.jsx"
import Page from './Page.jsx'

const Section1 = (props) => {
  return (
    <div className='min-h-screen w-full'>
      <Navbar />
      <Page users={props.users} />
    </div>
  )
}

export default Section1
