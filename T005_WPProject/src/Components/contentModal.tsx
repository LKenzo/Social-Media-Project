import { Navigate, useNavigate } from "react-router"
import type { contentCardData } from "../types/content"
import styles from  './contentModal.module.css'

interface contentModalProps {
    open: boolean
    onClose : () => void
    contentData : contentCardData
}

const ContentModal = ({open, onClose, contentData} : contentModalProps) => {
    const Navigate = useNavigate()

    function navigateTo() {
        onClose()
        Navigate(`/profile/${contentData.username}`)
    }
    
    return (
        <>
        <div className={styles.contentScreen} onClick={onClose}>
        </div>
        <div className={styles.contentContainer}>
            {contentData.type !== 'text' && (
                <>
                {(contentData.type === 'video' && !contentData.mediaURL?.endsWith('.gif')) ? (
                    <div className={styles.mediaWrapper}>
                        <video src={contentData.mediaURL} className={styles.mediaFile} autoPlay controls></video>
                    </div>
                ) : (
                    <div className={styles.mediaWrapper}>
                        <img src={contentData.mediaURL} className={styles.mediaFile} alt="gambar :D" />      
                    </div>
                )}
                <div className={styles.commentsContainer}>
                    <div className={styles.profileContainer}>
                        <div className={styles.profileLeft}>
                            <button className={styles.profileButton} onClick={() => navigateTo()}>
                                <img src={contentData.avatarURL} alt="" className={styles.profile} />
                            </button>
                            <p>{contentData.views}</p>
                        </div>
                        <div className={styles.profileRight}>
                            <p className={styles.title}>{contentData.username}</p>
                            <button className={styles.followButton}>
                                Follow
                            </button>
                        </div>
                    </div>
                </div>
                </>
            )}
        </div>
        </>
    )
}

export default ContentModal