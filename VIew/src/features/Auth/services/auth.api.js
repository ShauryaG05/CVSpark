import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

const api = axios.create({
    baseURL:BACKEND_URL,
    withCredentials:true
})

export async function LogingUser({ email, password }) {
    try{
        const response = await api.post(`/api/auth/login`, {
            email,
            password
        })

        return response.data

    }catch(error){
        console.log(error)
        throw error
    }   
}

export async function RegisterUser({username, email, password, target_role}) {
    try{
        const response = await api.post(`/api/auth/register`,{

            username,
            email,
            password,
            target_role

        },)
        return response.data
    }catch(error){
        console.log("error")
        throw error

    }
}


export async function Logout(){

    try{
        const response = await api.get(`/api/auth/logout`) 

        return response.data;
    }catch(error){
        console.log("error in logging out")
        throw error
    }
}


export async function getMe(){
    try{
        const response = await api.get(`/api/auth/getme`)
        return response.data
    }catch(error){
        console.log("Error in fetching data")
        throw error
    }
}
