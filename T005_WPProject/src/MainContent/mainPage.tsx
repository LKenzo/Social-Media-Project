import styles from "./mainPage.module.css"

const mainPage = () => {
    return(
        <div className={styles.mainContainer}>
            <div className={styles.sidebarSpace}></div>
            <div className={styles.mainPage}>
                <div className={styles.contentContainer}>
                    <div className={styles.rowContent}></div>
                    <div className={styles.rowContent}></div>
                    <div className={styles.rowContent}></div>
                    <div className={styles.rowContent}></div>
                    <div className={styles.rowContent}></div>
                </div>
            </div>
        </div>
    )
}

export default mainPage