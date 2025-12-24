-- CreateTable
CREATE TABLE `User` (
    `UserID` INTEGER NOT NULL AUTO_INCREMENT,
    `Username` VARCHAR(255) NOT NULL,
    `Password` VARCHAR(255) NOT NULL,
    `Description` VARCHAR(255) NULL,
    `ProfilePicture` VARCHAR(255) NULL,
    `Followers` INTEGER NOT NULL DEFAULT 0,
    `TotalLikes` INTEGER NOT NULL DEFAULT 0,
    `TotalReports` INTEGER NOT NULL DEFAULT 0,
    `AreaID` INTEGER NOT NULL,
    `PrivateContent` BOOLEAN NOT NULL DEFAULT false,
    `PrivatePinned` BOOLEAN NOT NULL DEFAULT false,
    `PrivateLike` BOOLEAN NOT NULL DEFAULT false,
    `LikeNotification` BOOLEAN NOT NULL DEFAULT true,
    `CommentNotification` BOOLEAN NOT NULL DEFAULT true,
    `FollowNotification` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `User_Username_key`(`Username`),
    PRIMARY KEY (`UserID`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Content` (
    `ContentID` INTEGER NOT NULL AUTO_INCREMENT,
    `CreatorID` INTEGER NOT NULL,
    `ParentID` INTEGER NULL,
    `Title` VARCHAR(255) NULL,
    `Description` VARCHAR(255) NULL,
    `PostType` VARCHAR(255) NOT NULL,
    `Private` BOOLEAN NOT NULL DEFAULT false,
    `Views` INTEGER NOT NULL DEFAULT 0,
    `Likes` INTEGER NOT NULL DEFAULT 0,
    `Comments` INTEGER NOT NULL DEFAULT 0,
    `Pins` INTEGER NOT NULL DEFAULT 0,
    `Reports` INTEGER NOT NULL DEFAULT 0,
    `Score` DOUBLE NOT NULL DEFAULT 0,
    `AreaID` INTEGER NOT NULL,
    `CreatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `PublishedAt` DATETIME(3) NULL,

    PRIMARY KEY (`ContentID`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `File` (
    `FileID` INTEGER NOT NULL AUTO_INCREMENT,
    `FilePath` VARCHAR(255) NOT NULL,
    `FileType` VARCHAR(255) NOT NULL,
    `ContentID` INTEGER NOT NULL,
    `ContentAreaID` INTEGER NOT NULL,

    PRIMARY KEY (`FileID`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Comment` (
    `CommentID` INTEGER NOT NULL AUTO_INCREMENT,
    `ContentID` INTEGER NOT NULL,
    `CreatorID` INTEGER NOT NULL,
    `ParentID` INTEGER NULL,
    `Text` VARCHAR(255) NOT NULL,
    `CreatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`CommentID`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `HistoryContent` (
    `UserID` INTEGER NOT NULL,
    `ContentID` INTEGER NOT NULL,
    `Reps` INTEGER NOT NULL DEFAULT 0,
    `Liked` BOOLEAN NOT NULL DEFAULT false,
    `Pinned` BOOLEAN NOT NULL DEFAULT false,

    PRIMARY KEY (`UserID`, `ContentID`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Content` ADD CONSTRAINT `Content_CreatorID_fkey` FOREIGN KEY (`CreatorID`) REFERENCES `User`(`UserID`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `File` ADD CONSTRAINT `File_ContentID_fkey` FOREIGN KEY (`ContentID`) REFERENCES `Content`(`ContentID`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Comment` ADD CONSTRAINT `Comment_ContentID_fkey` FOREIGN KEY (`ContentID`) REFERENCES `Content`(`ContentID`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Comment` ADD CONSTRAINT `Comment_CreatorID_fkey` FOREIGN KEY (`CreatorID`) REFERENCES `User`(`UserID`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HistoryContent` ADD CONSTRAINT `HistoryContent_UserID_fkey` FOREIGN KEY (`UserID`) REFERENCES `User`(`UserID`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HistoryContent` ADD CONSTRAINT `HistoryContent_ContentID_fkey` FOREIGN KEY (`ContentID`) REFERENCES `Content`(`ContentID`) ON DELETE RESTRICT ON UPDATE CASCADE;
