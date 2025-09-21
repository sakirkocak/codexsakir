'use client';

import { useEffect, useState } from 'react';
import { auth, googleProvider } from '@/lib/firebase/client';
import { signInWithPopup, onAuthStateChanged } from 'firebase/auth';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const unsub = onAuthStateChanged(auth, user => {
			if (user) router.replace('/dashboard');
		});
		return () => unsub();
	}, [router]);

	async function handleGoogleLogin() {
		try {
			setLoading(true);
			setError(null);
			await signInWithPopup(auth, googleProvider);
			router.replace('/dashboard');
		} catch (err: any) {
			setError(err?.message ?? 'Login failed');
		} finally {
			setLoading(false);
		}
	}

	return (
		<main className="flex min-h-screen items-center justify-center p-6">
			<div className="max-w-md w-full space-y-6">
				<h1 className="text-3xl font-bold text-center">Sign in</h1>
				{error && (
					<div className="rounded-md bg-red-50 p-3 text-red-700 text-sm">{error}</div>
				)}
				<button
					onClick={handleGoogleLogin}
					disabled={loading}
					className="w-full rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
				>
					{loading ? 'Signing in…' : 'Continue with Google'}
				</button>
			</div>
		</main>
	);
}
