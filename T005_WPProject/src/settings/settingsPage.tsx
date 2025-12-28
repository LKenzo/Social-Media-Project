import style from './settingsPage.module.css'

const settingsPage = () => {
    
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
                        <div>
                            <label className={style.label}>Profile Picture</label>
                            <div>
                            <input type="" />
                            <p className={style.p}>Update your profile Information</p>
                            </div>
                        </div>
                    </div>
                    <div className={style.containerOption}>
                        <div>
                            <label className={style.label}>Bio/Description</label>
                            <br />
                            <input type="text" className={style.textField} />
                        </div>
                    </div>
                    <div>
                        <button>
                            Update Profile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default settingsPage