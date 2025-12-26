import { Image, Video } from "react-feather"
import styles from "./CreateContentModal.module.css"

type ButtonProps = {
    options: string
}

export const ShowButton = (props:ButtonProps) => {
    return (
        <div className="optionsContainer">
            {
                props.options === 'image' ? (
                    <>
                    
                    <div className={styles.uploadContainer}>
                        <h6>Upload Images</h6>
                        <button className={styles.uploadButton}>
                            <Image /> Add Images
                        </button>
                    </div>
                    </>
                ) : (
                    <div className={styles.uploadContainer}>
                        <h6>Upload Videos</h6>
                        <button className={styles.uploadButton}>
                            <Video /> Add Videos
                        </button>
                    </div>
                )
            }
            <div className={styles.uploadContainer}>
                <h6>Thumbnail *</h6>
                <button className={styles.uploadButton}>
                    <Image /> Add Thumbnail
                </button>
            </div>
        </div>
    )
}