import { useEffect, useState } from "react"
import ContentCard from "../Components/contentcard"
import styles from "./profile.module.css"
import axios from "axios"
import type { contentResponse } from "../types/content"
import mapContent from "../utils/contentMapper"
import { useParams } from "react-router"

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

const profilePage = () => {
    const {username : paramUsername} = useParams()
    const [profile, setProfile] = useState("")
    const [username, setUsername] = useState("")
    const [bio, setBio] = useState("")
    const [buttonOption, setButtonOption] = useState("")
    const [myContents, setMyContents] = useState<contentResponse[]>([])

    useEffect(() => {
        const getUserData = async() => {
            try {

                const token = localStorage.getItem("accessToken")
                
                if(!token) {
                    return
                }
                
                const backend = await axios.get("http://localhost:3000/users/profile", {
                    headers: {Authorization: `Bearer ${token}`}
                })
    
                const user = backend.data

                if(user.Username === paramUsername) {
                    setUsername(user.Username)
                    setBio(user.Description)
        
                    if(user.ProfilePicture) {
                        setProfile(`http://localhost:3000/uploads/${user.ProfilePicture}`)
                    }
    
                    const contentRes = await axios.get("http://localhost:3000/contents/posted", {
                        headers: {Authorization: `Bearer ${token}`}
                    })
    
                    setMyContents(contentRes.data)
                }
                else {
                    const otherBackend = await axios.get(`http://localhost:3000/users/search`, {
                        headers: {Authorization: `Bearer ${token}`},
                        params: {
                            username: paramUsername,
                            areaId: user.AreaID
                        }
                    })

                    const otherUser = otherBackend.data
                    setUsername(otherUser.Username)
                    setBio(otherUser.Description)

                    if(otherUser.ProfilePicture) {
                        setProfile(`http://localhost:3000/uploads/${otherUser.ProfilePicture}`)
                    }
    
                    const contentRes = await axios.get("http://localhost:3000/contents/otherpost", {
                        headers: {Authorization: `Bearer ${token}`},
                        params: {
                            userID: otherUser.UserID
                        }
                    })
    
                    setMyContents(contentRes.data)
                }
            }
            catch(error) {
                console.error(error)
            }
        }
        getUserData()
    }, [])

    return(
        <div className={styles.mainContainer}>
            <div className={styles.sidebarSpace}></div>
            <div className={styles.mainPage}>
                <div className={styles.profileContainer}>
                    <img id={styles.profile} src={profile || "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"} alt="" />
                    <div className={styles.profileDiv}>
                        <label id={styles.username}>{username}</label>
                    </div>
                    <div className={styles.profileDiv}>
                        <label id={styles.bio}>{bio}</label>
                    </div>
                    <div className={styles.profileComponents}>
                        <div className={styles.component}>
                            <label id={styles.counter}>0</label>
                            <label>reports</label>
                        </div>
                        <div className={styles.component}>
                            <label id={styles.counter}>0</label>
                            <label>Followers</label>
                        </div>
                        <div className={styles.component}>
                            <label id={styles.counter}>0</label>
                            <label>Followings</label>
                        </div>
                        <div className={styles.component}>
                            <label id={styles.counter}>0</label>
                            <label>Likes</label>
                        </div>
                    </div>
                    <div className={styles.profileButtons}>
                        <button id={styles.edit}>
                            Edit Profile
                        </button>
                        <button id={styles.share}>
                            Share
                        </button>
                    </div>
                </div>
                <div className={styles.feedBar}>
                    <button className={styles.feedOptions} onClick={() => setButtonOption("content")}>
                        <label htmlFor="">All</label>
                    </button>
                    <button className={styles.feedOptions} onClick={() => setButtonOption("liked")}>
                        <label htmlFor="">Liked</label>
                    </button>
                    <button className={styles.feedOptions} onClick={() => setButtonOption("pinned")}>
                        <label htmlFor="">Pinned</label>
                    </button>
                </div>
                <div className={styles.rowContent}>
                    {/* {feedDummy.map((item => (
                        <ContentCard key={item.id} data={item} />
                    )))} */}
                    {
                        <>
                        {myContents.map((item) => (
                            <ContentCard key={item.ContentID} data={mapContent(item)} />
                        ))}
                        </>
                    }
                </div>
            </div>
        </div>
    )
}

export default profilePage