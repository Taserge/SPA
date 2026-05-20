import { getSession, addSession, deleteSession } from './api';

export const sessions = {
	create(user) {
		const hash = Math.random().toString(36).slice(2);

		addSession(hash, user);

		return hash;
	},
	async remove(hash) {
		const session = await getSession(hash);

		if (!session) {
			return;
		}

		deleteSession(session.id);
	},
	async access(hash, accessRoles) {
		const dbSession = await getSession(hash);

		return !!dbSession?.user && accessRoles.includes(dbSession.user.roleId);
	},
};
