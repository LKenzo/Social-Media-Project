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

type notifProps = {
    open: boolean;
    onClose: () => void;
}

const Notifbox = ({open, onClose}:notifProps) => {

    if(!open) return null
    return( //masih kurang sih ini, harus ku tambahin samping kiri dan kanan notifbox (overlay jadi button biar bisa close otomatis)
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
                    <button className={styles.x} onClick={onClose}>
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
                            <div className={styles.profile}>
                                <img className={styles.profilePic} src="data:image/png;base64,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" alt="" />
                            </div>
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

export default Notifbox