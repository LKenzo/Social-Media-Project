import { useRef, useState } from 'react'
import style from './settingsPage.module.css'


const settingsPage = () => {
    const [file, setFile] = useState<File | undefined>()
    const [preview, setPreview] = useState <string | undefined>(undefined) 
    
    const fileRef = useRef<HTMLInputElement>(null)
    const handleButtonClick = () => {
        fileRef.current?.click()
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

    return (
        <div className={style.mainContainer}>
            <div className={style.sidebarSpace}></div>
            <div className={style.mainPage}>
                <div className={style.title}>
                    <h1>Settings</h1>
                </div>
                <div className={style.privateContainer}>
                    <div >
                        <label htmlFor="" className={style.label}>Privacy Settings</label>
                        <p className={style.p}>Control who can see your content</p>
                    </div>
                    <div className={style.containerBottom}>
                        <div className={style.containerOption}>
                            <div>
                                <label className={style.label}>Private Content</label>
                                <p className={style.p}>Hide your uploaded content</p>
                            </div>
                            <input type='radio'></input>
                        </div>
                        <div className={style.containerOption}>
                            <div>
                                <label htmlFor="" className={style.label}>Private Pinned</label>
                                <p className={style.p}>Hide your pinned Content</p>
                            </div>
                            
                            <input type='radio'></input>                
                        </div>
                        <div className={style.containerOption}>
                            <div>
                                <label className={style.label}>Private Liked</label>
                                <p className={style.p}>Hide your liked content</p>
                            </div>
                            <input type='radio'></input>                
                        </div>
                    </div>
                </div>
                <div className={style.notificationContainer}>
                    <div >
                        <label htmlFor="" className={style.label}>Push Notification Settings</label>
                    </div>
                    <div className={style.containerBottom}>
                        <div className={style.containerOption}>
                            <div>
                                <label className={style.label}>Like Notification</label>
                                <p className={style.p}>Disabled notification for likes</p>
                            </div>
                            <input type='radio'></input>
                        </div>
                        <div className={style.containerOption}>
                            <div>
                                <label htmlFor="" className={style.label}>Comment Notifications</label>
                                <p className={style.p}>Disabled notifications for comments</p>
                            </div>
                            
                            <input type='radio'></input>                
                        </div>
                        <div className={style.containerOption}>
                            <div>
                                <label className={style.label}>Following Notifications</label>
                                <p className={style.p}>Disable following notification</p>
                            </div>
                            <input type='radio'></input>                
                        </div>
                    </div>
                </div>
                <div className={style.profileContainer}>
                    <div className={style.containerOption}>
                        <div>
                            <label className={style.label}>Private Content</label>
                            <p className={style.p}>Update your profile Information</p>
                        </div>
                    </div>
                    <div className={style.containerOption}>
                        <div className={style.profileContent}>
                            <label className={style.label}>Profile Picture</label>
                            <div className={style.profileChooser}>
                                <div className={style.profileFrame}>
                                    <img src={preview || "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"}
                                     alt="" className={style.profilePreview}/>
                                    <button className={style.profileButton} onClick={handleButtonClick}>test</button>
                                </div>
                                <div>
                                <input type="file" ref={fileRef} name="image" accept='image/*' onChange={handleOnChange} hidden/>
                                <p className={style.p}>Supported formats: JPG, PNG, GIF (Max 5MB)</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={style.containerOption}>
                        <div className={style.descContainer}>
                            <label className={style.label}>Bio/Description</label>
                            <input type="text" className={style.textField} placeholder='hello'/>
                            <p className={style.p}>../200 characters</p>
                        </div>
                    </div>
                    <div className={style.buttonContainer}>
                        <button className={style.button}>
                            Update Profile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default settingsPage