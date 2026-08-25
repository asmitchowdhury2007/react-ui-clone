import './App.css'
import React from 'react'
import Section1 from "./components/section1/section1.jsx"
import Section2 from "./components/section2/section2.jsx"
const App = () => {
  const users =[
    {
      image : "https://images.unsplash.com/photo-1709545900940-f86b833d5704?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5kaWElMjBmbGFnfGVufDB8fDB8fHww",
      about : "Hi there",
      tag : "Satisfied",
    },
    {
      image : "https://images.unsplash.com/photo-1740487093022-2200fc73883f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8",
      about : "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Numquam maxime ratione pariatur reprehenderit delectus officiis, praesentium quibusdam quas molestias iure aspernatur? Deleniti, veritatis perspiciatis iure alias illum aspernatur enim magni",
      tag : "Follow Me",
    },
    {
      image : "https://images.unsplash.com/photo-1787478348156-ffcf2781e461?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      about : "Hola",
      tag : "Subscribe",
    },

  ]
  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
    </div>
  )
}

export default App
