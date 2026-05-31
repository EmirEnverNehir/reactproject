import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [profile, setProfile] = useState({
        name: "",
        answers: []
    })    
    const [profiles, setProfiles] = useState([])     

    const saveProfile = (newProfile) => {
        setProfiles(prev => [...prev, newProfile])     
    }

    return(
        <AuthContext.Provider value={{ profile, setProfile, profiles, saveProfile }}>
            {children}
        </AuthContext.Provider>
    )
}