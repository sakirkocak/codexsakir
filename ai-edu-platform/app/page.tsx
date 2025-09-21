export default function HomePage() {
	return (
		<main className="flex min-h-screen items-center justify-center p-6">
			<div className="max-w-md w-full space-y-6">
				<h1 className="text-3xl font-bold text-center">AI Edu Platform</h1>
				<p className="text-center text-gray-600">Welcome! Please sign in to continue.</p>
				<a
					className="block w-full text-center rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
					href="/login"
				>
					Go to Login
				</a>
			</div>
		</main>
	);
}
