import { Heart, MapPin, MessageCircle} from 'react-feather'
import styles from './contentcard.module.css'


type ContentData = {
    id: number
    username: string
    avatarURL: string
    type?: 'image' | 'video' | 'text'
    mediaURL?: string
    caption: string
    likes: number
    comments: number
    pins: number
}

interface ContentProps {
    data: ContentData
}

const ContentCard = ({data}: ContentProps) => {
    return (
        <div className={styles.cardContainer}>
            {data.type !== 'text' && (
                <div className={styles.thumbnail}>
                    <div className={styles.typeContent}>
                        {data.type === "video" ? "video" : "image"}
                    </div>
                    {data.type === 'video' ? (
                        <div className={styles.videoWrapper}>
                            <video src={data.mediaURL}></video>
                        </div>
                    ) : (
                        <div className={styles.imageWrapper}>
                            <img src={data.mediaURL} alt="gambar :D" />      
                        </div>
                    )}
                </div>
            )}
            <div className={styles.details}>
                {data.type === 'text' && (
                    <div className={styles.title}>
                        <p>{data.caption}</p>
                    </div>
                )}
                <div className={styles.userInfo}>
                    <div className={styles.tempProfile}></div> {/*Nanti jangan lupa ganti biar gak static */}
                    <p>{data.username}</p> 
                </div>
                {data.type !== 'text' && (
                    <div className={styles.title}>
                        <p>{data.caption}</p>
                    </div>
                )}
                <div className={styles.iconContainer}>
                    <div className={styles.buttonWrapper}>
                        <button className={styles.button}>
                            <Heart />
                        </button>
                        <p>{data.likes}</p>
                    </div>
                    <div className={styles.buttonWrapper}>
                        <button className={styles.button}>
                            <MessageCircle />
                        </button>
                        <p>{data.comments}</p>
                    </div>
                    <div className={styles.buttonWrapper}>
                        <button className={styles.button}>
                            < MapPin/>
                        </button>
                        <p>{data.pins}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContentCard