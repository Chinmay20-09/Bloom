import { PageHeader } from "../../components/common/PageHeader";
export function ProfilePage() {
	return (
		<>
			<PageHeader
				eyebrow="Your space"
				title="Profile"
				description="Personalize your preferences and care for your account."
			/>
			<div className="rounded-[2rem] bg-white p-8 shadow-[0_10px_35px_rgba(52,72,60,0.06)]">
				<p className="text-dark-text/50">Profile settings will live here.</p>
			</div>
		</>
	);
}
