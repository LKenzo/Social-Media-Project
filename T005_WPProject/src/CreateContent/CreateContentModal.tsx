import { useState } from 'react'
import styles from './CreateContentModal.module.css'
import {Image, Video, X} from 'react-feather'
import { ShowButton } from './ShowButton';

type contentProps = {
    open: boolean;
    onClose: () => void;
}


export default function CreateContentModal({open, onClose}:contentProps) {
    
    const [contentType, setContentType] = useState<'image' | 'video' | null>(null);

    if(!open) return null
    return (
        <div className={styles.contentContainer}>
            <div className={styles.createContainer}>
                <div className={styles.topContainer}>
                    <h3>Create Content</h3>
                    <button className={styles.button} onClick={onClose}>
                        <X/>
                    </button>
                </div>
                <div className={styles.centerContainer}>
                    <form action="" method='get'></form>
                    <h6>Title</h6>
                    <input type="text" placeholder="What's your content about?" id={styles.contentTitle}/>
                    <h6>Published At</h6>
                    <input type="date" />
                    <h6>Description</h6>
                    <input type="text" placeholder="Add more details about your content.." id={styles.contentDesc}/>
                    <br />
                    <div className={styles.private}>
                        <label id={styles.privateLabel} htmlFor="privateContent">Make this Content Private (Only you can see it)</label>
                        <input type="radio" name='privateContent'id={styles.privateRadio}/>
                    </div>
                    <h6>Content Type</h6>
                    <div className={styles.contentType}>
                        <button className={`${styles.imgButton} ${styles.button}`} onClick={() => setContentType('image')}>
                            <Image /> Image
                        </button>
                        <button className={`${styles.imgButton} ${styles.button}`}onClick={() => setContentType('video')}>
                            <Video /> Video
                        </button>
                    </div>
                    {contentType !== null &&(
                        <ShowButton options={contentType} />
                    )}
                </div>
                <div className={styles.bottomContainer}>
                    <div className={styles.test}>
                        <button className={`${styles.submitButton} ${styles.button}`} onClick={onClose}>
                            Cancel
                        </button>
                        <button className={`${styles.submitButton} ${styles.button}`}>
                            Create Content
                        </button>
                    </div>
                </div>

            </div>
        </div>
    )
}