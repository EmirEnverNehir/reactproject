import { useTimer } from "./timer"
import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"

export const First = () => {
    const firstLines = ["Welcome and thank you for your partitipation for this test", "Shortly we will begin the procces"]

    const { seconds, isActive, setIsActive, setZero, index, lines } = useTimer(firstLines)
    const navigate = useNavigate()
    useEffect(() => {
    if (seconds === 10) {
      navigate('/secondpage')
    }
    }, [seconds])
    
 
    return (
        <>
            <h1>Seconds: {seconds}</h1>
            <h2>{lines[index]}</h2>
            <hr/>
            <button onClick={() => setIsActive(!isActive)}>
                {isActive ? "Stop" : "Start"}
            </button>
            <button onClick={() => setZero(0)}>Reset</button>
             
            
        </>
    )
}