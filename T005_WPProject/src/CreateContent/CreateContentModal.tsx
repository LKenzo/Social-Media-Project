import styles from './CreateContentModal.module.css'
import {X} from 'react-feather'

export default function CreateContentModal() {
    return (
        <div className="main-container">
            <div className={styles.contentContainer}>
                <div className={styles.createContainer}>
                    <div className={styles.topContainer}>
                        <h3>Create Content</h3>
                        <X/>
                    </div>
                    <div className={styles.centerContainer}>
                        <form action="" method='get'></form>
                        <h6>Title</h6>
                        <input type="text" />
                        <h6>Published At</h6>
                        <input type="date" />
                        <h6>Description</h6>
                        <input type="text" />
                        <br />
                        <div className={styles.private}>
                            <input type="text" />
                            <input type="radio" />
                        </div>
                        <h6>Content Type</h6>
                        <div className={styles.contentType}>
                            <input type="button" value="Image" className={styles.imgButton}/>
                            <input type="button" value="video"className={styles.imgButton}/>
                        </div>
                    </div>
                    <div className={styles.bottomContainer}>
                        <div className={styles.test}>
                            <input type="button" value="Cancel" className={styles.submitButton}/>
                            <input type="button" value="Create Content"className={styles.submitButton}/>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}