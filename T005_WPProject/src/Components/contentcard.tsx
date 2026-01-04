import { Heart, MapPin, MessageCircle} from 'react-feather'
import styles from './contentcard.module.css'
import type { contentCardData } from '../types/content'
import { useState } from 'react'
import ContentModal from './contentModal'


interface ContentProps {
    data: contentCardData
}

const ContentCard = ({data}: ContentProps) => {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
        <div className={styles.cardContainer} onClick={() => setIsOpen(true)}>
            {data.type !== 'text' && (
                <div className={styles.thumbnailWrapper}>
                    <div className={styles.typeContent}>
                        {data.type === "video" ? "video" : "image"}
                    </div>
                    {data.type === 'video' ? (
                        <div className={styles.videoWrapper}>
                            <video src={data.thumbnailURL} className={styles.thumbnail}></video>
                        </div>
                    ) : (
                        <div className={styles.imageWrapper}>
                            <img src={data.thumbnailURL} className={styles.thumbnail} alt="gambar :D" />      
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
                    <div className={styles.tempProfile}>
                        <img src={data.avatarURL} alt="" className={styles.profileImage}/>
                    </div>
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
        {isOpen && (
            <ContentModal open={isOpen} onClose={() => setIsOpen(false)} contentData = {data}/>
        )}
        </>
    )
}

export default ContentCard