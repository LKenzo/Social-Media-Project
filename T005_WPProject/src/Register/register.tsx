import './register.css'
import { useNavigate } from "react-router";
// import { Link } from 'react-router'

export default function register() {

    const Navigate = useNavigate()

    function goToLogin() {
        Navigate("/login")
    }

    return (
        <div className='regist-container'>
            <div className='register-container'>
                <h2>Create Account</h2>
                <form action="" method="get" onSubmit={goToLogin}>
                    <h5>Username</h5>
                    <input type="text" placeholder="Enter your username" required/>
                    <h5>Password</h5>
                    <input type="password" placeholder="Enter your password" required/>
                    <h5>Confirm Password</h5>
                    <input type="password" placeholder="Confirm password" required/>
                    <br />
                    <h5>Region</h5>
                    <select name="region" id="">
                        <option value="china">China</option>
                        <option value="america">America</option>
                        <option value="indonesia">Indonesia</option>
                    </select>
                    <br/>
                    <input type="submit" value="Create Account" className='submit'></input>
                    <p>Already Have an account? <a href="/login">Login</a></p>
                    
                    {/* <link to="/login">login</link> */}
                    
                    {/* <a href='../login'></a> */}
                </form>
            </div>
        </div>
    )
}