"use client";

import { AuthClient } from "@/services/auth/auth.contract";
import { AuthService } from "@/services/auth/auth.service";
import { useState } from "react";
import { useMounted } from "./useMounted";

export const useAuth = (client: AuthClient) => {
	const [session, setSession] = useState<{
		isAuthenticated: boolean;
	}>({
		isAuthenticated: false,
	});

	const authService = new AuthService(client);
	const isMounted = useMounted();

	const refresh = () => {
		setSession(authService.getSession());
	};

	return {
		session: isMounted ? authService.getSession() : null,
		login: async () => {
			await authService.login();
			refresh();
		},
		logout: async () => {
			await authService.logout();
			refresh();
		},
	};
};
