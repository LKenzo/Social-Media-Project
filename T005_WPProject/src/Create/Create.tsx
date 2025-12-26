import { useState } from "react"
import styles from "./Create.module.css"
import CreateOption from "./CreateOption";

const Create = () => {
    
    const [createType, setCreateType] = useState<'content' | 'post' | 'board'> ('content');

    return(
        <div className={styles.mainContainer}>
            <div className={styles.sidebarSpace}></div>
            <div className={styles.mainPage}>
                <div className={styles.createContainer}>
                    <h1>Create</h1>
                    <div className={styles.navBar}>
                        <button className={styles.navButton} onClick={() => setCreateType("content")}>
                            Content
                        </button>
                        <button className={styles.navButton} onClick={() => setCreateType("post")}>
                            Post
                        </button>
                        <button className={styles.navButton} onClick={() => setCreateType("board")}>
                            Board
                        </button>
                    </div>
                    <CreateOption name={createType} />
                </div>
            </div>
        </div>
    )
}

export default Create