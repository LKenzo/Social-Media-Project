/*
  Warnings:

  - Added the required column `RecieverID` to the `Message` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `message` ADD COLUMN `RecieverID` INTEGER NOT NULL;
