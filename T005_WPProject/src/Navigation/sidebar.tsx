import { useEffect, useState } from 'react'
import styles from './sidebar.module.css'
import { Home, Inbox, LogOut, MessageSquare, Plus, Search, Settings, User } from 'react-feather'
import { useNavigate } from 'react-router'
import Notifbox from '../NotifBox/Notifbox'
import axios from 'axios'

const sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [username, setUsername] = useState("")
    const [profile, setProfile] = useState("")
    const Navigate = useNavigate();

    function navigateTo(target : string) {
        Navigate(`/${target}`)
    }

    useEffect(() => {
        const fetchUserData = async() => {
            try {
                const token = localStorage.getItem("accessToken")
                if(!token) return;
                
                const backend = await axios.get("http://localhost:3000/users/profile", {
                    headers: {Authorization: `Bearer ${token}`}
                })
    
                const user = backend.data
                
                setUsername(user.Username)
    
                if(user.ProfilePicture !== "") {
                    console.log(user.ProfilePicture)
                    setProfile(`http://localhost:3000/uploads/${user.ProfilePicture}`)
                }
            }
            catch(error) {
                console.error(error)
            }
        }
        fetchUserData()
    }, [])

    return (
        <>
        <div className={styles.sidebarContainer}>
            <div className={styles.profileContainer}>
                <button className={styles.profileButton} onClick={() => navigateTo(`profile/${username}`)}>
                    <img className={styles.profilePic} src={profile || "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"} alt="" />
                </button>
                <p className={styles.username}>{username}</p>
            </div>
            <div className={styles.topContainer}>
                <div className={styles.iconContainer}>
                    <button className={styles.button} onClick={() => navigateTo('home')}>
                        <Home />
                    </button>
                    <button className={styles.button} onClick={() => navigateTo('search')}>
                        <Search />
                    </button>
                    <button className={styles.button} onClick={() => navigateTo('create')}>
                        <Plus />
                    </button>
                    <button className={styles.button}>
                        <MessageSquare />
                    </button>
                    <button className={styles.button} onClick={() => setIsOpen(!isOpen)}>
                        <Inbox/>
                    </button>
                </div>
            </div>
            <div className={styles.bottomContainer}>
                <div className={styles.iconContainer}>
                    <button className={styles.button} onClick={() => navigateTo('settings')}>
                        <Settings />
                    </button>
                    <button className={styles.button}>
                        <LogOut className={styles.button} onClick={() =>navigateTo('')}/>
                    </button>
                </div>
            </div>
        </div>
        <div>
            <Notifbox open={isOpen} onClose={() => setIsOpen(false)}/>
        </div>
        </>
    )
}

export default sidebar