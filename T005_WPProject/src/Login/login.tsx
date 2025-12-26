import { useState } from 'react'
import './login.css'
import { useNavigate } from 'react-router'

export default function login() {
    const Navigate = useNavigate()
    const [username, setUsername] = useState("")

    function goToMain() {
        
        localStorage.setItem("User", username) 
        
        Navigate("/home")
    }

    return (
        <div className='regist-container'>
            <div className='login-container'>
                <h2>Login</h2>
                <form action="" method="get" onSubmit={goToMain}>
                    <h5>Username</h5>
                    <input type="text" placeholder="Enter your username" value={username} required onChange={(e) => setUsername(e.target.value)}/>
                    <h5>Password</h5>
                    <input type="password" placeholder="Enter your password" required/>
                    <br />
                    <h5>Region</h5>
                    <select name="region" id="">
                        <option value="china">China</option>
                        <option value="america">America</option>
                        <option value="indonesia">Indonesia</option>
                    </select>
                    <br/>
                    <input type="submit" value="Sign In" className='sign-in'></input>
                    <p>Don't have an account? <a href="/register">Register</a></p>
                </form>
            </div>
        </div>
    )
}