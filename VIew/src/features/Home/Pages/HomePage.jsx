import { useAuth } from "../../Auth/Hooks/useAuth"

function HomePage() {
    const { user } = useAuth()

    return <h1>Welcome, {user?.username}</h1>
}

export default HomePage
