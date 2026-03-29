import React from 'react'
import Btncomp from './compnents/Btncomp'
import Cards from './compnents/Cards'

function App() {
  const Data = [
    {name: "Brendon", profession: "Coder", image: 'https://images.unsplash.com/photo-1613667821723-35e4e3e04671?q=80&w=1109&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', isfrind:false},
    {name: "Riizi", profession: "Sports", image: 'https://images.unsplash.com/photo-1541600278744-d4cba88bb2c7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', isfrind:false},
    {name: "Alison", profession: "Police", image: 'https://images.unsplash.com/photo-1519276841933-2496a0cb2533?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', isfrind:false},
    {name: "Victor", profession: "Army", image: 'https://images.unsplash.com/photo-1639926891796-4f4f7a16889f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', isfrind:false},
  ];

  return (
    <>
      {/* <Btncomp content="Know More" color="bg-blue-500" />
      <Btncomp content="Download" color="bg-green-500" /> */}


      <Cards data={Data} />
    </>
  )
}

export default App