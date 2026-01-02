import { useEffect, useState } from "react"
import ContentCard from "../Components/contentcard"
import styles from "./mainPage.module.css"
import axios from "axios"
import type { contentResponse } from "../types/content"
import mapContent from "../utils/contentMapper"

const mainPage = () => {
    const [contents, setContents] = useState<contentResponse[]>([])

    useEffect(() => {
        const fetchContent = async() => {
            try {
                const token = localStorage.getItem("accessToken")
                const response = await axios.get('http://localhost:3000/contents', {
                    headers: {Authorization: `Bearer ${token}`}
                })
                setContents(response.data)
            }
            catch(error) {
                alert(error)
                console.error(error)
            }
        }
        fetchContent()
    }, [])

    return(
        <div className={styles.mainContainer}>
            <div className={styles.sidebarSpace}></div>
            <div className={styles.mainPage}>
                <div className={styles.feedBar}>
                    <button className={styles.feedOptions}>
                        <label htmlFor="">All</label>
                    </button>
                    <button className={styles.feedOptions}>
                        <label htmlFor="">Following</label>
                    </button>
                    <button className={styles.feedOptions}>
                        <label htmlFor="">Friends</label>
                    </button>
                </div>
                <div className={styles.rowContent}>
                    {/* {feedDummy.map((item => (
                        <ContentCard key={item.id} data={item} />
                    )))} */}
                    {contents.map((item => {
                        return <ContentCard key={item.ContentID} data={mapContent(item)} />
                    }))}
                </div>
            </div>
        </div>
    )
}

export default mainPage

// const feedDummy = [
//    {
//         id: 1,
//         username: "LKenzo",
//         avatarURL: "https://cdn.rri.co.id/berita/Biak/o/1736839757226-Quotes_Instagram_Post_20250114_162917_0000/0r6veoxiizypda2.png", 
//         type: 'image'as const, 
//         mediaURL: "https://networktik.com/wp-content/uploads/2024/11/7.png",
//         caption: "Gacor gak sih",
//         likes: 0,
//         comments: 0,
//         pins: 0
//     },
//     {
//         id: 2,
//         username: "LKenzo",
//         avatarURL: "https://cdn.rri.co.id/berita/Biak/o/1736839757226-Quotes_Instagram_Post_20250114_162917_0000/0r6veoxiizypda2.png", 
//         type: 'image'as const, 
//         mediaURL: "https://i.ytimg.com/vi/0WH9oiYMS3M/maxresdefault.jpg",
//         caption: "Gacor gak sih",
//         likes: 0,
//         comments: 0,
//         pins: 0
//     },
//     {
//         id: 3,
//         username: "LKenzo",
//         avatarURL: "https://cdn.rri.co.id/berita/Biak/o/1736839757226-Quotes_Instagram_Post_20250114_162917_0000/0r6veoxiizypda2.png", 
//         type: 'image'as const, 
//         mediaURL: "https://archive.smashing.media/assets/344dbf88-fdf9-42bb-adb4-46f01eedd629/68dd54ca-60cf-4ef7-898b-26d7cbe48ec7/10-dithering-opt.jpg",
//         caption: "Gacor gak sih",
//         likes: 0,
//         comments: 0,
//         pins: 0
//     },
//     {
//         id: 4,
//         username: "LKenzo",
//         avatarURL: "https://cdn.rri.co.id/berita/Biak/o/1736839757226-Quotes_Instagram_Post_20250114_162917_0000/0r6veoxiizypda2.png", 
//         type: 'image'as const, 
//         mediaURL: "https://i.ytimg.com/vi/0WH9oiYMS3M/maxresdefault.jpg",
//         caption: "Gacor gak sih",
//         likes: 0,
//         comments: 0,
//         pins: 0
//     },
//     {
//         id: 5,
//         username: "LKenzo",
//         avatarURL: "https://cdn.rri.co.id/berita/Biak/o/1736839757226-Quotes_Instagram_Post_20250114_162917_0000/0r6veoxiizypda2.png", 
//         type: 'image'as const, 
//         mediaURL: "https://ishadeed.com/assets/masonry/twitter-card.jpg",
//         caption: "Gacor gak sih",
//         likes: 0,
//         comments: 0,
//         pins: 0
//     },
//     {
//         id: 6,
//         username: "LKenzo",
//         avatarURL: "https://cdn.rri.co.id/berita/Biak/o/1736839757226-Quotes_Instagram_Post_20250114_162917_0000/0r6veoxiizypda2.png", 
//         type: 'image'as const, 
//         mediaURL: "https://archive.smashing.media/assets/344dbf88-fdf9-42bb-adb4-46f01eedd629/68dd54ca-60cf-4ef7-898b-26d7cbe48ec7/10-dithering-opt.jpg",
//         caption: "Gacor gak sih",
//         likes: 0,
//         comments: 0,
//         pins: 0
//     }, 
// ]
