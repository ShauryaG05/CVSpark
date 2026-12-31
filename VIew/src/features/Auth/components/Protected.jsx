import { useContext, useEffect, useState } from "react"
import { Navigate, Outlet } from "react-router-dom"
import { AuthContext } from "../auth.context"
import { getMe } from "../services/auth.api"

// Asks the backend whether the session cookie is valid before rendering any child route.
function Protected() {
    const { user, setUser } = useContext(AuthContext)
    const [checking, setChecking] = useState(true)

    useEffect(() => {
        let ignore = false

        getMe()
            .then((data) => { if (!ignore) setUser(data.user) })
            .catch(() => { if (!ignore) setUser(null) })
            .finally(() => { if (!ignore) setChecking(false) })

        return () => { ignore = true }
    }, [setUser])

    if (checking) return <h1>Loading...</h1>

    if (!user) return <Navigate to="/auth/login" replace />

    return <Outlet />
}

export default Protected
