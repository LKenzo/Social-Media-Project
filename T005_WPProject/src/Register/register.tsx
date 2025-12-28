import { useState } from 'react';
import './register.css'
import { useNavigate } from "react-router";
import axios from 'axios';
// import { Link } from 'react-router'

export default function register() {

    const Navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [region, setRegion] = useState("1")

    const [isLoading, setIsLoading] = useState(false);
    const [ErrorMessage, setErrorMessage] = useState("") //belum set notification pop-up

    async function handleRegister(e: React.FormEvent) {
        e.preventDefault()
        setErrorMessage("")
        setIsLoading(true)

        if(password !== confirmPassword) {
            setErrorMessage("Password does not match!");
            setIsLoading(false)
            return
        }
        try {
            const userData = {
                Username: username,
                Password: password,
                AreaID: parseInt(region)
            }

            const backend = await axios.post("http://localhost:3000/users/register", userData)
            setIsLoading(false)
            Navigate("/")
        } catch (error: any) {
            setIsLoading(false)
            
            if (error.response && error.response.data && error.response.data.message) {
                const msg = error.response.data.message
                setErrorMessage(Array.isArray(msg) ? msg[0] : msg);
            } else {
                setErrorMessage(error.message)
            }
        }
    }

    function goToLogin() {
        Navigate("/")
    }

    return (
        <div className='regist-container'>
            <div className='register-container'>
                <h2>Create Account</h2>
                <form action="" method="get" onSubmit={handleRegister}>
                    <h5>Username</h5>
                    <input type="text" placeholder="Enter your username" required value={username} onChange={(e) => setUsername(e.target.value)}/>

                    <h5>Password</h5>
                    <input type="password" placeholder="Enter your password" required value={password} onChange={(e) => setPassword(e.target.value)}/>

                    <h5>Confirm Password</h5>
                    <input type="password" placeholder="Confirm password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}/>
                    
                    <br />
                    <h5>Region</h5>
                    <select name="region" value={region} onChange={(e) => setRegion(e.target.value)}>
                        <option value="1">China</option>
                        <option value="2">America</option>
                        <option value="3">Indonesia</option>
                    </select>
                    <br/>
                    <input type="submit" value="Create Account" className='submit'></input>
                    <p>Already Have an account? <a href="/">Login</a></p>
                    
                    {/* <link to="/login">login</link> */}
                    
                    {/* <a href='../login'></a> */}
                </form>
            </div>
        </div>
    )
}