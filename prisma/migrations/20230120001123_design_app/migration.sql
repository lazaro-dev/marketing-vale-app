/*
  Warnings:

  - You are about to drop the `_CategoryToProject` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `_CategoryToProject` DROP FOREIGN KEY `_CategoryToProject_A_fkey`;

-- DropForeignKey
ALTER TABLE `_CategoryToProject` DROP FOREIGN KEY `_CategoryToProject_B_fkey`;

-- DropForeignKey
ALTER TABLE `chat_messages` DROP FOREIGN KEY `chat_messages_chat_message_file_id_fkey`;

-- AlterTable
ALTER TABLE `chat_messages` MODIFY `chat_message_file_id` VARCHAR(191) NULL;

-- DropTable
DROP TABLE `_CategoryToProject`;

-- AddForeignKey
ALTER TABLE `chat_messages` ADD CONSTRAINT `chat_messages_chat_message_file_id_fkey` FOREIGN KEY (`chat_message_file_id`) REFERENCES `chat_message_files`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
