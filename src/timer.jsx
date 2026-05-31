import { useState, useEffect } from "react"

export const useTimer = (lines = []) => {
    const [index, setIndex] = useState(0)
    const [seconds, setSeconds] = useState(0)
    const [isActive, setIsActive] = useState(false)

    useEffect(() => {
        let interval = null
        if (isActive) {
            interval = setInterval(() => {
                setSeconds((prev) => prev + 1)
            }, 1000)
        } else {
            clearInterval(interval)
        }
        return () => clearInterval(interval)
    }, [isActive])

    useEffect(() => {
        if (seconds % 5 === 0 && seconds !== 0) {
            setIndex((prev) => prev + 1)
        }
    }, [seconds])

    const setZero = () =>{
        setSeconds(0)
        setIndex(0)

    }

    return { seconds, isActive, setIsActive, setZero, index, lines }
}