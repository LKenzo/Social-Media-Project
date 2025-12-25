import type { NotifItems } from '../Components/notifItems';
import styles from './notifbox.module.css'
import { Bell, X } from 'react-feather'

const test:NotifItems[] = [
    { id: 1, name: "Max", desc: "started following you!", time: "09:00 AM" },
    { id: 2, name: "Jason", desc: "liked your photo.", time: "10:30 AM" },
    { id: 3, name: "Jason", desc: "liked your photo.", time: "10:30 AM" },
    { id: 4, name: "Marcel", desc: "commented on your post.", time: "12:00 PM" },
    { id: 5, name: "Marcel", desc: "commented on your post.", time: "12:00 PM" },
    { id: 6, name: "Aaron", desc: "started following you!", time: "02:45 PM" },
    { id: 7, name: "Aaron", desc: "started following you!", time: "02:45 PM" },
    { id: 8, name: "Aaron", desc: "started following you!", time: "02:45 PM" },
    { id: 9, name: "Aaron", desc: "started following you!", time: "02:45 PM" },
];

const notifbox = () => {
    return(
        <div className={styles.mainContainer}>
            <div className={styles.topContainer}>
                <div className={styles.notifTitle}>
                    <div className={styles.bell}> {
                        <Bell size="15px"/>
                    }
                    </div>
                    <p>Notifications</p>
                </div>
                <div>
                    <button className={styles.x}>
                        <X size="15px"/>
                    </button>
                </div>
            </div>
            <div className={styles.centerContainer}>
                {/* <div className={styles.notifMessage}>
                    <div className={styles.profileContainer}>
                        <div className={styles.profile}>

                        </div>
                    </div>
                    <div className={styles.messageContainer}>
                        <p className={styles.name}>dummy new Follower</p>
                        <p className={styles.desc}>dummy started following you!</p>
                        <p className={styles.desc}>00:00 AM</p>
                    </div>
                </div> */}
                {test.map((item) => (
                    <div key={item.id} className={styles.notifMessage}>
                        <div className={styles.profileContainer}>
                            <div className={styles.profile}></div>
                        </div>
                        <div className={styles.messageContainer}>
                            <p className={styles.name}>{item.name}</p>
                            <p className={styles.desc}>{item.desc}</p>
                            <p className={styles.desc}>{item.time}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className={styles.bottomContainer}>
                <p>Mark all as read</p>
            </div>
        </div>
    )
}

export default notifbox