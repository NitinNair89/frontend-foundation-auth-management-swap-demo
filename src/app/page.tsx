import { cookieClient } from "@/clients/cookie/cookie.client";
import { jwtAuthClient } from "@/clients/jwt/jwt.client";
import { FeatureCard } from "@/components/FeatureCard";

export default function HomePage() {
	return (
		<section className="page-container">
			<p className="page-subtitle">
				Demonstrate authentication swapping (cookies → jwt) with zero UI changes
			</p>

			<div className="feature-grid">
				<FeatureCard key="cookie" client={cookieClient} title="Using Cookies" />
				<FeatureCard key="jwt" client={jwtAuthClient} title="Using JWT" />
			</div>
		</section>
	);
}
