import { useTimer } from "./timer"
import { useRef,useState, useEffect, useContext } from "react"
import { Link, useNavigate } from "react-router-dom"
import { AuthContext } from "./authcontext"  

export const Questionere = () => {
    const [answer, setAnswer] = useState(0)
    const [selected, setSelected] = useState(false) 
    const [selectedAnswer, setSelectedAnswer] = useState(null) 
    const [userAnswers, setUserAnswers] = useState([])
    const [isFinished, setIsFinished] = useState(false)
    const { saveProfile, profile, setProfile } = useContext(AuthContext)
    const navigate = useNavigate()
    const formRef = useRef(null)
    const questons = ["First question How are you feeling about this?","Up or down?","Left or Right?","You caught last two questions were mixed right? We didnt made any mistake."]
    const answers1 = ["Good ","Left","up","No"]
    const asnwers2 = ["Even Better","Right","down","Yes"]

    const QuestionChanger = () => {
        setUserAnswers((prev) => [...prev, selectedAnswer])
        setAnswer((prev) => prev + 1)
        setSelected(false)
        formRef.current.reset()
    }  
    useEffect(() => {
    if (isFinished) {
        setIsFinished(false)
        navigate('/finalpage')
    }
    }, [profile])


  const FinalQuestion = () => {
    setIsFinished(true)
    setProfile(prev => ({
        ...prev,              
        answers: userAnswers  
    }))
    }


     

    return(
        <>
         <h2>{questons[answer]}</h2>
        <form ref={formRef}>
         <input type="radio" name="answer" value={answers1[answer]}  onChange={(e) =>{ setSelectedAnswer(e.target.value), setSelected(true)}} /> {answers1[answer]} 
         <input type="radio" name="answer" value={asnwers2[answer]}  onChange={(e) =>{ setSelectedAnswer(e.target.value), setSelected(true)}} /> {asnwers2[answer]}
        </form>
        <h1>  </h1>
        {selected && <button onClick={QuestionChanger}>Next</button>}
        <button onClick={FinalQuestion}>TESTERSF</button>

        
        </>
    )
}