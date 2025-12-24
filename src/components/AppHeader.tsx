"use client";

import { ThemeToggle } from "@/components/ThemeToggle";

export function AppHeader() {
	return (
		<header className="app-header">
			<h1 className="page-title">Frontend Foundation - Auth Swap Demo</h1>
			<ThemeToggle />
		</header>
	);
}
