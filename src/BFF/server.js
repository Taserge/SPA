import {
	authorize,
	fetchUsers,
	fetchRoles,
	register,
	logout,
	updateUserRole,
	removeUser,
} from './operations';

export const server = {
	authorize,
	logout,
	register,
	fetchUsers,
	fetchRoles,
	updateUserRole,
	removeUser,
};
