import styles from './sidebar.module.css'
import { Home, Inbox, LogOut, MessageSquare, Plus, Search, Settings } from 'react-feather'

const sidebar = () => {
    return (
        <div className={styles.sidebarContainer}>
            <div className={styles.topContainer}>
            <div className={styles.profileContainer}>
                    <div className={styles.profile}>
                        
                    </div>
                </div>
                <div className={styles.iconContainer}>
                    <Home/>
                    <Search/>
                    <Plus/>
                    <MessageSquare/>
                    <Inbox/>
                    {/* <a href="/login">Login</a>
                    <a href="/register">Register</a> */}
                </div>
            </div>
            <div className={styles.bottomContainer}>
                <div className={styles.iconContainer}>
                    <Settings/>
                    <LogOut/>
                </div>
            </div>
        </div>
    )
}

export default sidebar