-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TABLE `cache` (
	`key` varchar(255) NOT NULL,
	`value` mediumtext NOT NULL,
	`expiration` bigint(20) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `cache_locks` (
	`key` varchar(255) NOT NULL,
	`owner` varchar(255) NOT NULL,
	`expiration` bigint(20) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `candidats` (
	`id` bigint(20) unsigned AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`telephone` varchar(255) NOT NULL,
	`cv` varchar(255) NOT NULL,
	`date_naissance` date DEFAULT 'NULL',
	`offer_id` bigint(20) unsigned NOT NULL,
	`image` varchar(150) DEFAULT 'NULL',
	`created_at` timestamp DEFAULT 'NULL',
	`updated_at` timestamp DEFAULT 'NULL',
	`deleted_at` timestamp DEFAULT 'NULL'
);
--> statement-breakpoint
CREATE TABLE `failed_jobs` (
	`id` bigint(20) unsigned AUTO_INCREMENT NOT NULL,
	`uuid` varchar(255) NOT NULL,
	`connection` text NOT NULL,
	`queue` text NOT NULL,
	`payload` longtext NOT NULL,
	`exception` longtext NOT NULL,
	`failed_at` timestamp NOT NULL DEFAULT 'current_timestamp()',
	CONSTRAINT `failed_jobs_uuid_unique` UNIQUE(`uuid`)
);
--> statement-breakpoint
CREATE TABLE `jobs` (
	`id` bigint(20) unsigned AUTO_INCREMENT NOT NULL,
	`queue` varchar(255) NOT NULL,
	`payload` longtext NOT NULL,
	`attempts` smallint(5) unsigned NOT NULL,
	`reserved_at` int(10) unsigned DEFAULT 'NULL',
	`available_at` int(10) unsigned NOT NULL,
	`created_at` int(10) unsigned NOT NULL
);
--> statement-breakpoint
CREATE TABLE `job_batches` (
	`id` varchar(255) NOT NULL,
	`name` varchar(255) NOT NULL,
	`total_jobs` int(11) NOT NULL,
	`pending_jobs` int(11) NOT NULL,
	`failed_jobs` int(11) NOT NULL,
	`failed_job_ids` longtext NOT NULL,
	`options` mediumtext DEFAULT 'NULL',
	`cancelled_at` int(11) DEFAULT 'NULL',
	`created_at` int(11) NOT NULL,
	`finished_at` int(11) DEFAULT 'NULL'
);
--> statement-breakpoint
CREATE TABLE `migrations` (
	`id` int(10) unsigned AUTO_INCREMENT NOT NULL,
	`migration` varchar(255) NOT NULL,
	`batch` int(11) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `model_has_permissions` (
	`permission_id` bigint(20) unsigned NOT NULL,
	`model_type` varchar(255) NOT NULL,
	`model_id` bigint(20) unsigned NOT NULL
);
--> statement-breakpoint
CREATE TABLE `model_has_roles` (
	`role_id` bigint(20) unsigned NOT NULL,
	`model_type` varchar(255) NOT NULL,
	`model_id` bigint(20) unsigned NOT NULL
);
--> statement-breakpoint
CREATE TABLE `offers` (
	`id` bigint(20) unsigned AUTO_INCREMENT NOT NULL,
	`title` varchar(150) DEFAULT 'NULL',
	`created_at` timestamp DEFAULT 'NULL',
	`updated_at` timestamp DEFAULT 'NULL',
	`deleted_at` timestamp DEFAULT 'NULL',
	`bio` text NOT NULL,
	`company` varchar(255) NOT NULL,
	`user_id` bigint(20) unsigned NOT NULL
);
--> statement-breakpoint
CREATE TABLE `password_reset_tokens` (
	`email` varchar(255) NOT NULL,
	`token` varchar(255) NOT NULL,
	`created_at` timestamp DEFAULT 'NULL'
);
--> statement-breakpoint
CREATE TABLE `permissions` (
	`id` bigint(20) unsigned AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`guard_name` varchar(255) NOT NULL,
	`created_at` timestamp DEFAULT 'NULL',
	`updated_at` timestamp DEFAULT 'NULL',
	CONSTRAINT `permissions_name_guard_name_unique` UNIQUE(`name`,`guard_name`)
);
--> statement-breakpoint
CREATE TABLE `personal_access_tokens` (
	`id` bigint(20) unsigned AUTO_INCREMENT NOT NULL,
	`tokenable_type` varchar(255) NOT NULL,
	`tokenable_id` bigint(20) unsigned NOT NULL,
	`name` text NOT NULL,
	`token` varchar(64) NOT NULL,
	`abilities` text DEFAULT 'NULL',
	`last_used_at` timestamp DEFAULT 'NULL',
	`expires_at` timestamp DEFAULT 'NULL',
	`created_at` timestamp DEFAULT 'NULL',
	`updated_at` timestamp DEFAULT 'NULL',
	CONSTRAINT `personal_access_tokens_token_unique` UNIQUE(`token`)
);
--> statement-breakpoint
CREATE TABLE `roles` (
	`id` bigint(20) unsigned AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`guard_name` varchar(255) NOT NULL,
	`created_at` timestamp DEFAULT 'NULL',
	`updated_at` timestamp DEFAULT 'NULL',
	CONSTRAINT `roles_name_guard_name_unique` UNIQUE(`name`,`guard_name`)
);
--> statement-breakpoint
CREATE TABLE `role_has_permissions` (
	`permission_id` bigint(20) unsigned NOT NULL,
	`role_id` bigint(20) unsigned NOT NULL
);
--> statement-breakpoint
CREATE TABLE `sessions` (
	`id` varchar(255) NOT NULL,
	`user_id` bigint(20) unsigned DEFAULT 'NULL',
	`ip_address` varchar(45) DEFAULT 'NULL',
	`user_agent` text DEFAULT 'NULL',
	`payload` longtext NOT NULL,
	`last_activity` int(11) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` bigint(20) unsigned AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(255) NOT NULL,
	`email_verified_at` timestamp DEFAULT 'NULL',
	`password` varchar(255) NOT NULL,
	`remember_token` varchar(100) DEFAULT 'NULL',
	`created_at` timestamp DEFAULT 'NULL',
	`updated_at` timestamp DEFAULT 'NULL',
	CONSTRAINT `users_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
ALTER TABLE `candidats` ADD CONSTRAINT `candidats_offer_id_foreign` FOREIGN KEY (`offer_id`) REFERENCES `offers`(`id`) ON DELETE cascade ON UPDATE restrict;--> statement-breakpoint
ALTER TABLE `model_has_permissions` ADD CONSTRAINT `model_has_permissions_permission_id_foreign` FOREIGN KEY (`permission_id`) REFERENCES `permissions`(`id`) ON DELETE cascade ON UPDATE restrict;--> statement-breakpoint
ALTER TABLE `model_has_roles` ADD CONSTRAINT `model_has_roles_role_id_foreign` FOREIGN KEY (`role_id`) REFERENCES `roles`(`id`) ON DELETE cascade ON UPDATE restrict;--> statement-breakpoint
ALTER TABLE `offers` ADD CONSTRAINT `offers_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE restrict;--> statement-breakpoint
ALTER TABLE `role_has_permissions` ADD CONSTRAINT `role_has_permissions_permission_id_foreign` FOREIGN KEY (`permission_id`) REFERENCES `permissions`(`id`) ON DELETE cascade ON UPDATE restrict;--> statement-breakpoint
ALTER TABLE `role_has_permissions` ADD CONSTRAINT `role_has_permissions_role_id_foreign` FOREIGN KEY (`role_id`) REFERENCES `roles`(`id`) ON DELETE cascade ON UPDATE restrict;--> statement-breakpoint
CREATE INDEX `cache_expiration_index` ON `cache` (`expiration`);--> statement-breakpoint
CREATE INDEX `cache_locks_expiration_index` ON `cache_locks` (`expiration`);--> statement-breakpoint
CREATE INDEX `jobs_queue_index` ON `jobs` (`queue`);--> statement-breakpoint
CREATE INDEX `model_has_permissions_model_id_model_type_index` ON `model_has_permissions` (`model_id`,`model_type`);--> statement-breakpoint
CREATE INDEX `model_has_roles_model_id_model_type_index` ON `model_has_roles` (`model_id`,`model_type`);--> statement-breakpoint
CREATE INDEX `personal_access_tokens_tokenable_type_tokenable_id_index` ON `personal_access_tokens` (`tokenable_type`,`tokenable_id`);--> statement-breakpoint
CREATE INDEX `personal_access_tokens_expires_at_index` ON `personal_access_tokens` (`expires_at`);--> statement-breakpoint
CREATE INDEX `sessions_user_id_index` ON `sessions` (`user_id`);--> statement-breakpoint
CREATE INDEX `sessions_last_activity_index` ON `sessions` (`last_activity`);
*/