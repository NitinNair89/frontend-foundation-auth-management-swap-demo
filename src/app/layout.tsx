import { AppHeader } from "@/components/AppHeader";
import { ThemeProvider } from "@/providers/theme-provider";
import "@/styles/global.css";

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<meta name="author" content="Nitin Chandran Nair" />
				<meta
					name="description"
					content="Demonstrate authentication swapping (cookies → jwt) with zero UI changes"
				/>
				<meta
					name="keywords"
					content="frontend, foundation, nextjs, tailwindcss, typescript, reactjs, jwt, cookie, jose"
				/>
				<title>Frontend Foundation - Auth Swap Demo</title>
			</head>
			<body className="min-h-screen bg-surface text-primary">
				<ThemeProvider>
					<AppHeader />
					<main>{children}</main>
				</ThemeProvider>
			</body>
		</html>
	);
}
