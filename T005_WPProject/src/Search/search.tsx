import { Search } from 'react-feather'
import ContentCard from '../Components/contentcard'
import styles from './search.module.css'
import { useEffect, useState } from 'react'
import axios from 'axios'
import type { contentResponse } from '../types/content'
import mapContent from '../utils/contentMapper'

// const feedDummy = [
//     {
//         id: 1,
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
//         id: 2,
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
//         mediaURL: "https://archive.smashing.media/assets/344dbf88-fdf9-42bb-adb4-46f01eedd629/68dd54ca-60cf-4ef7-898b-26d7cbe48ec7/10-dithering-opt.jpg",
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
//         mediaURL: "https://archive.smashing.media/assets/344dbf88-fdf9-42bb-adb4-46f01eedd629/68dd54ca-60cf-4ef7-898b-26d7cbe48ec7/10-dithering-opt.jpg",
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

type searchResult = {
    search: contentResponse[],
    discover: contentResponse[]
}

const SearchPage = () => {
    const [target, setTarget] = useState("")
    const [result, setResult] = useState<searchResult>({ search: [], discover: []})
    
    useEffect(() => {
        if(!target) {
            return;
        }

        const debounce = setTimeout(async () => {
            try {
                const token = localStorage.getItem("accessToken")
                const response = await axios.get(`http://localhost:3000/search?target=${target}`, {
                    headers: {Authorization: `Bearer ${token}`}
                })
                setResult(response.data)
            }
            catch(error) {
                console.error("Search Error!", error)
            }
        }, 1000)
        return() => clearTimeout(debounce)
    }, [target])

    return (
        <div className={styles.mainContainer}>
            <div className={styles.sidebarSpace}></div>
            <div className={styles.mainPage}>
                <div className={styles.searchBar}>
                    <Search />
                    <input type="text" placeholder='Search post, content, and people...' className={styles.searchField} onChange={(e) => setTarget(e.target.value)}/>
                </div>
                <h4 className={styles.h4}>Results</h4>
                <div className={styles.rowContent}>
                    {/* {feedDummy.map((item => (
                        <ContentCard key={item.id} data={item} />
                    )))} */}
                    {
                        <>
                        {result.search.map((item) => (
                            <ContentCard key={item.ContentID} data={mapContent(item)}/>
                        ))}
                        </>
                    }
                </div>
                <h4 className={styles.h4}>Discover More</h4>
                <div className={styles.rowContent}>
                    {
                        <>
                        {result.discover.map((item) => (
                            <ContentCard key={item.ContentID} data={mapContent(item)} />
                        ))}
                        </>
                    }
                </div>
            </div>
        </div>
    )
}

export default SearchPage