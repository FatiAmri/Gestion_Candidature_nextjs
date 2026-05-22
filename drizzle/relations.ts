import { relations } from "drizzle-orm/relations";
import { offers, candidats, permissions, modelHasPermissions, roles, modelHasRoles, users, roleHasPermissions } from "./schema";

export const candidatsRelations = relations(candidats, ({one}) => ({
	offer: one(offers, {
		fields: [candidats.offerId],
		references: [offers.id]
	}),
}));

export const offersRelations = relations(offers, ({one, many}) => ({
	candidats: many(candidats),
	user: one(users, {
		fields: [offers.userId],
		references: [users.id]
	}),
}));

export const modelHasPermissionsRelations = relations(modelHasPermissions, ({one}) => ({
	permission: one(permissions, {
		fields: [modelHasPermissions.permissionId],
		references: [permissions.id]
	}),
}));

export const permissionsRelations = relations(permissions, ({many}) => ({
	modelHasPermissions: many(modelHasPermissions),
	roleHasPermissions: many(roleHasPermissions),
}));

export const modelHasRolesRelations = relations(modelHasRoles, ({one}) => ({
	role: one(roles, {
		fields: [modelHasRoles.roleId],
		references: [roles.id]
	}),
}));

export const rolesRelations = relations(roles, ({many}) => ({
	modelHasRoles: many(modelHasRoles),
	roleHasPermissions: many(roleHasPermissions),
}));

export const usersRelations = relations(users, ({many}) => ({
	offers: many(offers),
}));

export const roleHasPermissionsRelations = relations(roleHasPermissions, ({one}) => ({
	permission: one(permissions, {
		fields: [roleHasPermissions.permissionId],
		references: [permissions.id]
	}),
	role: one(roles, {
		fields: [roleHasPermissions.roleId],
		references: [roles.id]
	}),
}));