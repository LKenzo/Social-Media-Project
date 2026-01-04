type fileData = {
    FileID: number
    FilePath: string
    FileType: string
}

export type contentResponse = {
    ContentID: number
    Title: string
    Description: string
    PostType: string
    Files: fileData[];
    Creator: {
        Username: string;
        ProfilePicture: string | null;
    };
    Likes: number
    comments: number
    pins: number
    views: number
}

export type contentCardData = {
    contentid: number
    username: string
    avatarURL: string
    type: string
    mediaURL?: string
    thumbnailURL?: string 
    caption: string
    likes: number
    comments: number
    pins: number
    views: number
}