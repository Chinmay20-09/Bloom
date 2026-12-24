import { Link } from "react-router-dom";

function AuthCard({ title, action }: { title: string; action: string }) {
	return (
		<main className="grid min-h-svh place-items-center bg-warm-ivory px-5">
			<section className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-[0_18px_60px_rgba(52,72,60,0.10)] sm:p-10">
				<Link to="/" className="mb-8 inline-flex items-center gap-3">
					<span className="grid size-10 place-items-center rounded-full bg-forest-green text-sm font-bold text-white">
						B
					</span>
					<span className="font-serif text-xl font-semibold text-dark-text">
						BLOOM
					</span>
				</Link>
				<h1 className="font-serif text-3xl text-dark-text">{title}</h1>
				<p className="mt-2 text-sm text-dark-text/55">
					Welcome to your personal space for reflection.
				</p>
				<form
					className="mt-8 space-y-4"
					onSubmit={(event) => event.preventDefault()}
				>
					{action === "Create account" && (
						<label className="block text-sm font-medium text-dark-text">
							Name
							<input
								className="mt-2 w-full rounded-xl border border-forest-green/10 bg-warm-ivory px-4 py-3 outline-none focus:border-soft-sage"
								type="text"
								placeholder="Your name"
							/>
						</label>
					)}
					<label className="block text-sm font-medium text-dark-text">
						Email
						<input
							className="mt-2 w-full rounded-xl border border-forest-green/10 bg-warm-ivory px-4 py-3 outline-none focus:border-soft-sage"
							type="email"
							placeholder="you@example.com"
						/>
					</label>
					<label className="block text-sm font-medium text-dark-text">
						Password
						<input
							className="mt-2 w-full rounded-xl border border-forest-green/10 bg-warm-ivory px-4 py-3 outline-none focus:border-soft-sage"
							type="password"
							placeholder="••••••••"
						/>
					</label>
					<button
						className="w-full rounded-xl bg-forest-green px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
						type="submit"
					>
						{action}
					</button>
				</form>
				<p className="mt-6 text-center text-sm text-dark-text/55">
					{action === "Create account"
						? "Already have an account?"
						: "New to BLOOM?"}{" "}
					<Link
						className="font-semibold text-forest-green"
						to={action === "Create account" ? "/login" : "/register"}
					>
						{action === "Create account" ? "Log in" : "Create account"}
					</Link>
				</p>
			</section>
		</main>
	);
}

export function LoginPage() {
	return <AuthCard title="Welcome back" action="Log in" />;
}
export function RegisterPage() {
	return <AuthCard title="Begin your journey" action="Create account" />;
}
