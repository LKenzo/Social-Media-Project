import React, { useState } from 'react'
import './login.css'
import { useNavigate } from 'react-router'
import axios from 'axios'

export default function login() {
    const Navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [region, setRegion] = useState("1")

    const [isLoading, setIsLoading] = useState(false)
    const [ErrorMessage, setErrorMessage] = useState("")

    async function handeLogin(e: React.FormEvent) {
        e.preventDefault()
        setErrorMessage("")
        setIsLoading(true)

        try {
            const userData = {
                Username: username,
                Password: password,
                AreaID: parseInt(region)
            }

            const backend = await axios.post("http://localhost:3000/auth/login", userData)
            
            localStorage.setItem("accessToken", backend.data.accessToken)
            localStorage.setItem("refreshToken", backend.data.refreshToken)
            
            setIsLoading(false)
            Navigate("/home")
        }
        catch(error: any) {
            setIsLoading(false)
            if (error.response && error.response.data && error.response.data.message) {
                setErrorMessage(error.response.data.message)
            } else {
                setErrorMessage("Login Failed")
            }
        }
    }

    return (
        <div className='regist-container'>
            <div className='login-container'>
                <h2>Login</h2>
                <form action="" method="" onSubmit={handeLogin}>
                    <h5>Username</h5>
                    <input type="text" placeholder="Enter your username" value={username} required onChange={(e) => setUsername(e.target.value)}/>
                    <h5>Password</h5>
                    <input type="password" placeholder="Enter your password" value={password} required onChange={(e) => setPassword(e.target.value)}/>
                    <br />
                    <h5>Region</h5>
                    <select name="region" id="" value={region} onChange={(e) => setRegion(e.target.value)}>
                        <option value="1">China</option>
                        <option value="2">America</option>
                        <option value="3">Indonesia</option>
                    </select>
                    <br/>
                    <input type="submit" value="Sign In" className='sign-in'></input>
                    <p>Don't have an account? <a href="/register">Register</a></p>
                </form>
            </div>
        </div>
    )
}