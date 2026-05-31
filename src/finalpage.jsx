import { useContext } from "react"
import { AuthContext } from "./authcontext"
import { useNavigate } from "react-router-dom"

export const Finalpage = () => {
    const { profile, profiles, saveProfile } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleSave = async () => {
        const res = await fetch('https://dummyjson.com/users/add', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(profile)
        })

        if (res.ok) {
            saveProfile(profile)
        }
    }

    return (
        <>
            <h1>Final Page</h1>

            {/* Current profile */}
            {profile ? (
                <>
                    <h2>Name: {profile.name || "No name provided"}</h2>
                    <h2>Current Answers:</h2>
                    {profile.answers?.map((answer, i) => (
                        <p key={i}>{answer}</p>
                    ))}
                    <button onClick={handleSave}>Save Profile</button>
                    <button onClick={() => navigate('/')}>Take Quiz Again</button>
                </>
            ) : (
                <h2>No profile yet</h2>
            )}

            {/* All saved profiles */}
            {profiles?.length > 0 && (
                <>
                    <h2>Saved Profiles:</h2>
                    {profiles.map((p, index) => (
                        <div key={index}>
                            <h3>Profile {index + 1}</h3>
                            <p>Name: {p?.name || "No name provided"}</p>
                            <p>Answers:</p>
                            {p?.answers?.map((answer, i) => (
                                <p key={i}>{answer}</p>
                            ))}
                        </div>
                    ))}
                </>
            )}
        </>
    )
}