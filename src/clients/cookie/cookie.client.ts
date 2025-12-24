"use client";

import { AuthClient } from "../../services/auth/auth.contract";

const COOKIE_KEY = "user_session";

export const cookieClient: AuthClient = {
	async login() {
		document.cookie = `${COOKIE_KEY}=john-doe; path=/`;
	},

	async logout() {
		document.cookie = `${COOKIE_KEY}=; Max-Age=0; path=/`;
	},

	getSession() {
		const hasCookie = document.cookie.includes(`${COOKIE_KEY}=`);
		return { isAuthenticated: hasCookie };
	},
};
