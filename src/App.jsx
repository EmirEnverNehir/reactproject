import { Route, Routes } from "react-router-dom"
import { useState, useEffect } from "react"
import { First } from "./first"
import { Nav } from "./nav"
import { useTimer } from "./timer"
import { SecondPage } from "./secondpage"
import { Questionere } from "./questionere"
import { Finalpage } from "./finalpage";




function App() {
  

  return (
    <>
    <nav> 
      <Routes>
        <Route element={<First/>} path="/" />
        <Route element={<SecondPage/>} path="/secondpage"/>
        <Route element={<Questionere/>} path="/questionere"/>
        <Route element={<Finalpage/>} path="/finalpage"/>
      </Routes>


    </nav>
    </>
  )
}

export default App