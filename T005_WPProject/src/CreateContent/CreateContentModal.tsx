import { useEffect, useRef, useState } from 'react'
import styles from './CreateContentModal.module.css'
import {Image, Video, X} from 'react-feather'
import axios from 'axios';

type contentProps = {
    open: boolean;
    onClose: () => void;
}

export default function CreateContentModal({open, onClose}:contentProps) {
    const [userID, setUserID] = useState <number | null>()
    const [areaID, setAreaID] = useState <number | null>()
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [contentType, setContentType] = useState<'image' | 'video' | null>(null);
    const [isPrivate, setPrivate] = useState(false)
    const [file, setFile] = useState <File | undefined>()
    const [thumbnail, setThumbnail] = useState <File | undefined>()
    const [publishedAt, setPublishedAt] = useState("")
    const [preview, setPreview] = useState <string | undefined>()
    const [thumbnailPreview, setThumbnailpreview] = useState <string | undefined>()
    const fileRef = useRef<HTMLInputElement>(null)
    const thumbnailRef = useRef<HTMLInputElement>(null)

    const handleButtonClick = () => {
        fileRef.current?.click()
    }

    const handleThumbnailButtonClick = () => {
        thumbnailRef.current?.click()
    }

    function handleOnChange(e: React.FormEvent<HTMLInputElement>) {
        const target = e.target as HTMLInputElement & {
            files: FileList
        }
        setFile(target.files[0])

        const fileReader = new FileReader
        fileReader.onload = function() {
            setPreview(fileReader.result as string)
        }

        fileReader.readAsDataURL(target.files[0])
    }

    useEffect(() => {
        const fetchUserData = async() => {
            try {
                const token = localStorage.getItem("accessToken")
                const response = await axios.get("http://localhost:3000/users/profile",{
                    headers: {Authorization: `Bearer ${token}`}
                })

                const data = response.data
                setUserID(data.UserID)
                setAreaID(data.AreaID)
            }
            catch(error) {
                console.error("Error tryin to fetch user data")
            }
        } 
        fetchUserData()
    }, [])

    function handleOnThumbnailChange(e: React.FormEvent<HTMLInputElement>) {
        const target = e.target as HTMLInputElement & {
            files: FileList
        }
        setThumbnail(target.files[0])

        const fileReader = new FileReader
        fileReader.onload = function() {
            setThumbnailpreview(fileReader.result as string)
        }
        
        fileReader.readAsDataURL(target.files[0])
    }

    async function handleUpdate() {
        if(!userID) {
            alert("Can't fetch userID!")
            return
        }
        try {
            const newForm = new FormData()
            newForm.append('Title', title)
            newForm.append('Description', description)
            newForm.append("AreaID", String(areaID))
            newForm.append('Private', String(isPrivate))
            newForm.append('PublishedAt', new Date(publishedAt).toISOString())
            
            newForm.append('PostType', contentType || "")
            
            if(file) {
                newForm.append('media', file)
            }
            if(thumbnail) {
                newForm.append('thumbnail', thumbnail)
            }

            const token = localStorage.getItem("accessToken")
            const response = await axios.post("http://localhost:3000/contents", newForm, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`
                }
            })
        }
        catch(error) {
            console.error(error)
        }
    }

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
                    <input type="text" placeholder="What's your content about?" id={styles.contentTitle} value={title} onChange={(e) => setTitle(e.target.value)}/>
                    <h6>Published At</h6>
                    <input type="date"  value={publishedAt} onChange={(e) => setPublishedAt(e.target.value)}/>
                    <h6>Description</h6>
                    <input type="text" placeholder="Add more details about your content.." id={styles.contentDesc} value={description} onChange={(e) => setDescription(e.target.value)}/>
                    <br />
                    <div className={styles.private}>
                        <label id={styles.privateLabel} htmlFor="privateContent">Make this Content Private (Only you can see it)</label>
                        <input type="checkbox" name='privateContent'id={styles.privateRadio} checked={isPrivate} onChange={(e) => setPrivate(e.target.checked)}/>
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
                        <div className="optionsContainer">
                            {
                                contentType === 'image' ? (
                                    <>
                                    <div className={styles.uploadContainer}>
                                        <h6>Upload Images</h6>
                                        <button className={styles.uploadButton} onClick={handleButtonClick}>
                                            <Image /> Add Images
                                            <input ref={fileRef} type="file" accept='image/*' hidden onChange={handleOnChange}/>
                                        </button>
                                    </div>
                                    </>
                                ) : (
                                    <div className={styles.uploadContainer}>
                                        <h6>Upload Videos</h6>
                                        <button className={styles.uploadButton} onClick={handleButtonClick}>
                                            <Video /> Add Videos
                                            <input ref={fileRef} type="file" accept='video/*' hidden onChange={handleOnChange}/>
                                        </button>
                                    </div>
                                )
                            }
                            <div className={styles.uploadContainer}>
                                <h6>Thumbnail *</h6>
                                <button className={styles.uploadButton} onClick={handleThumbnailButtonClick}>
                                    <Image /> Add Thumbnail
                                    <input ref={thumbnailRef} type="file" accept='file/*'hidden onChange={handleOnThumbnailChange}/>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
                <div className={styles.bottomContainer}>
                    <div className={styles.test}>
                        <button className={`${styles.submitButton} ${styles.button}`} onClick={onClose}>
                            Cancel
                        </button>
                        <button className={`${styles.submitButton} ${styles.button}`} onClick={handleUpdate}>
                            Create Content
                        </button>
                    </div>
                </div>

            </div>
        </div>
    )
}