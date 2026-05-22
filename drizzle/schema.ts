import { mysqlTable, mysqlSchema, AnyMySqlColumn, index, varchar, mediumtext, foreignKey, date, timestamp, unique, text, longtext, smallint, int, bigint  } from "drizzle-orm/mysql-core"
import { sql } from "drizzle-orm"

export const cache = mysqlTable("cache", {
	key: varchar({ length: 255 }).notNull(),
	value: mediumtext().notNull(),
	expiration: bigint({ mode: "number" }).notNull(),
},
(table) => [
	index("cache_expiration_index").on(table.expiration),
]);

export const cacheLocks = mysqlTable("cache_locks", {
	key: varchar({ length: 255 }).notNull(),
	owner: varchar({ length: 255 }).notNull(),
	expiration: bigint({ mode: "number" }).notNull(),
},
(table) => [
	index("cache_locks_expiration_index").on(table.expiration),
]);

export const candidats = mysqlTable("candidats", {
	id: bigint({ mode: "number" }).autoincrement().notNull(),
	name: varchar({ length: 255 }).notNull(),
	telephone: varchar({ length: 255 }).notNull(),
	cv: varchar({ length: 255 }).notNull(),
	// you can use { mode: 'date' }, if you want to have Date as type for this column
	dateNaissance: date("date_naissance", { mode: 'string' }).default('NULL'),
	offerId: bigint("offer_id", { mode: "number" }).notNull().references(() => offers.id, { onDelete: "cascade", onUpdate: "restrict" } ),
	image: varchar({ length: 150 }).default('NULL'),
	createdAt: timestamp("created_at", { mode: 'string' }).default('NULL'),
	updatedAt: timestamp("updated_at", { mode: 'string' }).default('NULL'),
	deletedAt: timestamp("deleted_at", { mode: 'string' }).default('NULL'),
});

export const failedJobs = mysqlTable("failed_jobs", {
	id: bigint({ mode: "number" }).autoincrement().notNull(),
	uuid: varchar({ length: 255 }).notNull(),
	connection: text().notNull(),
	queue: text().notNull(),
	payload: longtext().notNull(),
	exception: longtext().notNull(),
	failedAt: timestamp("failed_at", { mode: 'string' }).default('current_timestamp()').notNull(),
},
(table) => [
	unique("failed_jobs_uuid_unique").on(table.uuid),
]);

export const jobs = mysqlTable("jobs", {
	id: bigint({ mode: "number" }).autoincrement().notNull(),
	queue: varchar({ length: 255 }).notNull(),
	payload: longtext().notNull(),
	attempts: smallint().notNull(),
	reservedAt: int("reserved_at").default('NULL'),
	availableAt: int("available_at").notNull(),
	createdAt: int("created_at").notNull(),
},
(table) => [
	index("jobs_queue_index").on(table.queue),
]);

export const jobBatches = mysqlTable("job_batches", {
	id: varchar({ length: 255 }).notNull(),
	name: varchar({ length: 255 }).notNull(),
	totalJobs: int("total_jobs").notNull(),
	pendingJobs: int("pending_jobs").notNull(),
	failedJobs: int("failed_jobs").notNull(),
	failedJobIds: longtext("failed_job_ids").notNull(),
	options: mediumtext().default('NULL'),
	cancelledAt: int("cancelled_at").default('NULL'),
	createdAt: int("created_at").notNull(),
	finishedAt: int("finished_at").default('NULL'),
});

export const migrations = mysqlTable("migrations", {
	id: int().autoincrement().notNull(),
	migration: varchar({ length: 255 }).notNull(),
	batch: int().notNull(),
});

export const modelHasPermissions = mysqlTable("model_has_permissions", {
	permissionId: bigint("permission_id", { mode: "number" }).notNull().references(() => permissions.id, { onDelete: "cascade", onUpdate: "restrict" } ),
	modelType: varchar("model_type", { length: 255 }).notNull(),
	modelId: bigint("model_id", { mode: "number" }).notNull(),
},
(table) => [
	index("model_has_permissions_model_id_model_type_index").on(table.modelId, table.modelType),
]);

export const modelHasRoles = mysqlTable("model_has_roles", {
	roleId: bigint("role_id", { mode: "number" }).notNull().references(() => roles.id, { onDelete: "cascade", onUpdate: "restrict" } ),
	modelType: varchar("model_type", { length: 255 }).notNull(),
	modelId: bigint("model_id", { mode: "number" }).notNull(),
},
(table) => [
	index("model_has_roles_model_id_model_type_index").on(table.modelId, table.modelType),
]);

export const offers = mysqlTable("offers", {
	id: bigint({ mode: "number" }).autoincrement().notNull(),
	title: varchar({ length: 150 }).default('NULL'),
	createdAt: timestamp("created_at", { mode: 'string' }).default('NULL'),
	updatedAt: timestamp("updated_at", { mode: 'string' }).default('NULL'),
	deletedAt: timestamp("deleted_at", { mode: 'string' }).default('NULL'),
	bio: text().notNull(),
	company: varchar({ length: 255 }).notNull(),
	userId: bigint("user_id", { mode: "number" }).notNull().references(() => users.id, { onDelete: "cascade", onUpdate: "restrict" } ),
});

export const passwordResetTokens = mysqlTable("password_reset_tokens", {
	email: varchar({ length: 255 }).notNull(),
	token: varchar({ length: 255 }).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).default('NULL'),
});

export const permissions = mysqlTable("permissions", {
	id: bigint({ mode: "number" }).autoincrement().notNull(),
	name: varchar({ length: 255 }).notNull(),
	guardName: varchar("guard_name", { length: 255 }).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).default('NULL'),
	updatedAt: timestamp("updated_at", { mode: 'string' }).default('NULL'),
},
(table) => [
	unique("permissions_name_guard_name_unique").on(table.name, table.guardName),
]);

export const personalAccessTokens = mysqlTable("personal_access_tokens", {
	id: bigint({ mode: "number" }).autoincrement().notNull(),
	tokenableType: varchar("tokenable_type", { length: 255 }).notNull(),
	tokenableId: bigint("tokenable_id", { mode: "number" }).notNull(),
	name: text().notNull(),
	token: varchar({ length: 64 }).notNull(),
	abilities: text().default('NULL'),
	lastUsedAt: timestamp("last_used_at", { mode: 'string' }).default('NULL'),
	expiresAt: timestamp("expires_at", { mode: 'string' }).default('NULL'),
	createdAt: timestamp("created_at", { mode: 'string' }).default('NULL'),
	updatedAt: timestamp("updated_at", { mode: 'string' }).default('NULL'),
},
(table) => [
	index("personal_access_tokens_tokenable_type_tokenable_id_index").on(table.tokenableType, table.tokenableId),
	index("personal_access_tokens_expires_at_index").on(table.expiresAt),
	unique("personal_access_tokens_token_unique").on(table.token),
]);

export const roles = mysqlTable("roles", {
	id: bigint({ mode: "number" }).autoincrement().notNull(),
	name: varchar({ length: 255 }).notNull(),
	guardName: varchar("guard_name", { length: 255 }).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).default('NULL'),
	updatedAt: timestamp("updated_at", { mode: 'string' }).default('NULL'),
},
(table) => [
	unique("roles_name_guard_name_unique").on(table.name, table.guardName),
]);

export const roleHasPermissions = mysqlTable("role_has_permissions", {
	permissionId: bigint("permission_id", { mode: "number" }).notNull().references(() => permissions.id, { onDelete: "cascade", onUpdate: "restrict" } ),
	roleId: bigint("role_id", { mode: "number" }).notNull().references(() => roles.id, { onDelete: "cascade", onUpdate: "restrict" } ),
});

export const sessions = mysqlTable("sessions", {
	id: varchar({ length: 255 }).notNull(),
	userId: bigint("user_id", { mode: "number" }).default('NULL'),
	ipAddress: varchar("ip_address", { length: 45 }).default('NULL'),
	userAgent: text("user_agent").default('NULL'),
	payload: longtext().notNull(),
	lastActivity: int("last_activity").notNull(),
},
(table) => [
	index("sessions_user_id_index").on(table.userId),
	index("sessions_last_activity_index").on(table.lastActivity),
]);

export const users = mysqlTable("users", {
	id: bigint({ mode: "number" }).autoincrement().notNull(),
	name: varchar({ length: 255 }).notNull(),
	email: varchar({ length: 255 }).notNull(),
	emailVerifiedAt: timestamp("email_verified_at", { mode: 'string' }).default('NULL'),
	password: varchar({ length: 255 }).notNull(),
	rememberToken: varchar("remember_token", { length: 100 }).default('NULL'),
	createdAt: timestamp("created_at", { mode: 'string' }).default('NULL'),
	updatedAt: timestamp("updated_at", { mode: 'string' }).default('NULL'),
},
(table) => [
	unique("users_email_unique").on(table.email),
]);
