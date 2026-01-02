import { Plus } from 'react-feather'
import style from './Create.module.css'
import CreateContentModal from '../CreateContent/CreateContentModal'
import { useState } from 'react'

type contentTypes = {
    name: 'content' | 'post' | 'board'
}


const CreateOption = (props:contentTypes) => {
   
    const [isOpen, setIsOpen] = useState(false);
    
    return (
        <div className={style.contentContainer}>
            {props.name === 'content' && (
                <>
                <button className={style.addButton} onClick={() => setIsOpen(true)}>
                    <Plus /> Create New Content 
                </button>
                <div className={style.createdList}>
                    <>
                    No content found
                    {/* {result.search.map((item) => (
                            <ContentCard key={item.ContentID} data={mapContent(item)}/>
                        ))} */}
                    </>
                </div>

                {isOpen && (
                    <CreateContentModal open={isOpen} onClose={() => setIsOpen(false)} />
                )}
                </>
            )}
            {props.name === 'post' && (
                <>
                <button className={style.addButton}>
                    <Plus /> Create New Post
                </button>
                <div className={style.createdList}>
                    No post created yet
                </div>
                </>
            )}
            {props.name === 'board' && (
                <>
                <button className={style.addButton}>
                    <Plus /> Create New Board 
                </button>
                <div className={style.createdList}>
                    No board created yet
                </div>
                </>
            )}
        </div>
    )
}

export default CreateOption