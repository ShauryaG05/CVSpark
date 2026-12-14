import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { LogingUser, RegisterUser, Logout, getMe } from "../services/auth.api"


export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    const { user, setUser, loading, setLoading } = context

    const handleLogin = async ({ email, password }) => {
        setLoading(true)
        try {
            const data = await LogingUser({ email, password })
            const me = await getMe().catch(() => null)
            setUser(me?.user ?? data?.user ?? null)
            return data
        } catch (error) {
            throw error
        } finally {
            setLoading(false)
        }

    }

    const handleRegister = async ({ username, target_role, email, password }) => {
        setLoading(true)
        try {
            const data = await RegisterUser({ username, target_role, email, password })
            const me = await getMe().catch(() => null)
            setUser(me?.user ?? data?.user ?? null)
            return data
        } catch (error) {
            throw error
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        setLoading(true)
        try {
            const data = await Logout()
            setUser(null)
            return data
        } catch (error) {
            throw error
        } finally {
            setLoading(false)
        }
    }

    return { user, loading, handleLogin, handleRegister, handleLogout }
}
