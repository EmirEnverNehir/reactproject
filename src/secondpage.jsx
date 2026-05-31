import { useTimer } from "./timer"
import { useRef,useState, useEffect ,useContext} from "react"
import { Link, useNavigate } from "react-router-dom"
import { AuthContext } from "./authcontext"  

 

export const SecondPage = () => {
    const { setProfile,profile } = useContext(AuthContext)
    const SecondLines = ["Now first  we need you to write down your name.","Thank you for your cooperation.","Now you will be faced with a set of questions we need you to answear truthfully.", "If in any capacity we detect any information that isn't true the experiment will end and you will not get your payment."]
    const { seconds, isActive, setIsActive, setZero, index, lines } = useTimer(SecondLines)
     useEffect(() => {
        setZero(0)
    }, [])
    const inputRef = useRef(null)

   const hider = () => {
    if (inputRef.current.value !== "") {
        inputRef.current.style.display = "none"
    }

}
 const navigate = useNavigate()     
    useEffect(() => {
    setProfile(prev => ({
        ...prev,
        name: inputRef.current.value   
    }))
    if (seconds === 20) {
      navigate('/questionere')
    }
    }, [seconds])




const shower = () => {
    inputRef.current.style.display = "block"
    inputRef.current.value = ""
}
     
    

    return(
        <>
            <h1>Seconds: {seconds}</h1>
            <h2>{lines[index]}</h2>
            <input
                ref={inputRef}
                type="text" 
                name="username" 
                placeholder="Enter username" 
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            />
            <hr/>
            <button onClick={() => {hider(); setIsActive(!isActive)}}>
                {isActive ? "Stop" : "Start"}
            </button>
            <button onClick={() => {setZero(0);shower()}}>Reset</button>
        </>
    )
}