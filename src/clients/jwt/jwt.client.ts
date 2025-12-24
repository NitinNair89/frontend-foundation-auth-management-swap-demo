"use client";

import { AuthClient } from "@/services/auth/auth.contract";
import { SignJWT } from "jose";

let token: string | null = null;

const secret = new TextEncoder().encode("demo-secret");

export const jwtAuthClient: AuthClient = {
	async login() {
		token = await new SignJWT({ user: "john-doe" })
			.setProtectedHeader({ alg: "HS256" })
			.setIssuedAt()
			.setExpirationTime("2h")
			.sign(secret);
	},

	async logout() {
		token = null;
	},

	getSession() {
		return {
			isAuthenticated: Boolean(token),
			token: token ?? undefined,
		};
	},
};
