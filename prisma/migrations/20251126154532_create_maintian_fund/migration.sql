-- CreateTable
CREATE TABLE `maintainfund` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `fund_name` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `maintainfund_fund_name_key`(`fund_name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
