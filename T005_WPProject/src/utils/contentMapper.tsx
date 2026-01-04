import type { contentCardData, contentResponse } from "../types/content";

const mapContent = (item: contentResponse): contentCardData => {
    const mediaFile = item.Files.find(f => f.FileType !== 'thumbnail') || item.Files[0];
    const thumbnail = item.Files.find(f => f.FileType === 'thumbnail');
    const finalMeida = mediaFile ? `http://localhost:3000/uploads/${mediaFile.FilePath}` : ""
    const finalThumbnail = thumbnail ? `http://localhost:3000/uploads/${thumbnail.FilePath}` : ""
    const profile = item.Creator.ProfilePicture ? `http://localhost:3000/uploads/${item.Creator.ProfilePicture}` : "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"

    return {
        contentid: item.ContentID,
        username: item.Creator.Username,
        avatarURL: profile,
        type: item.PostType,
        mediaURL: finalMeida,
        thumbnailURL: finalThumbnail,
        caption: item.Description,
        likes: item.Likes,
        comments: item.comments,
        pins: item.pins,
        views: item.views
    }
}

export default mapContent