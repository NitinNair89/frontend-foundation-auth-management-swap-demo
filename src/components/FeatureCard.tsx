"use client";

import { useAuth } from "@/hooks/useAuth";
import { AuthClient } from "@/services/auth/auth.contract";

type FeatureCardProps = {
	title: string;
	client: AuthClient;
};

export function FeatureCard({ title, client }: FeatureCardProps) {
	const { login, logout, session } = useAuth(client);

	return (
		<div className="feature-card">
			<p className="feature-title mb-2">{title}</p>
			<p>
				Status:{" "}
				<strong>
					{session?.isAuthenticated ? "Authenticated" : "Logged out"}
				</strong>
			</p>

			{session?.token && (
				<p className="text-xs break-all text-secondary">JWT: {session.token}</p>
			)}

			<div className="mt-2">
				{!session?.isAuthenticated && (
					<button className="btn" onClick={login}>
						Login
					</button>
				)}
				{session?.isAuthenticated && (
					<button className="btn" onClick={logout}>
						Logout
					</button>
				)}
			</div>
		</div>
	);
}
