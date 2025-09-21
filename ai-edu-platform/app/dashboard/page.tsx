'use client';

import { useEffect, useMemo, useState } from 'react';
import { auth } from '@/lib/firebase/client';
import { onAuthStateChanged, signOut } from 'firebase/auth';

type LeaderEntry = { id: string; score: number; displayName?: string };

export default function DashboardPage() {
	const [userId, setUserId] = useState<string | null>(null);
	const [loading, setLoading] = useState(true);
	const [score, setScore] = useState<number>(0);
	const [rank, setRank] = useState<number | null>(null);
	const [leaderboard, setLeaderboard] = useState<LeaderEntry[]>([]);

	useEffect(() => {
		const unsub = onAuthStateChanged(auth, user => {
			if (!user) {
				window.location.href = '/login';
				return;
			}
			setUserId(user.uid);
		});
		return () => unsub();
	}, []);

	useEffect(() => {
		if (!userId) return;
		setLoading(true);
		Promise.all([
			fetch(`/api/points?userId=${encodeURIComponent(userId)}`).then(r => r.json()),
			fetch(`/api/points?limit=10`).then(r => r.json())
		])
			.then(([selfData, boardData]) => {
				setScore(selfData?.score ?? 0);
				setRank(selfData?.rank ?? null);
				setLeaderboard(boardData?.leaderboard ?? []);
			})
			.finally(() => setLoading(false));
	}, [userId]);

	const title = useMemo(() => {
		if (loading) return 'Loading…';
		return `Your points: ${score}${rank ? ` • Rank #${rank}` : ''}`;
	}, [loading, score, rank]);

	return (
		<main className="min-h-screen p-6 max-w-3xl mx-auto">
			<div className="flex items-center justify-between mb-6">
				<h1 className="text-2xl font-bold">Dashboard</h1>
				<button
					onClick={() => signOut(auth).then(() => (window.location.href = '/login'))}
					className="rounded-md bg-gray-200 px-3 py-1 text-sm hover:bg-gray-300"
				>
					Sign out
				</button>
			</div>

			<div className="rounded-lg border bg-white p-4 mb-8">
				<p className="text-lg font-medium">{title}</p>
			</div>

			<div className="rounded-lg border bg-white p-4">
				<h2 className="font-semibold mb-3">Top 10 Leaderboard</h2>
				<ol className="space-y-2">
					{leaderboard.map((entry, idx) => (
						<li key={entry.id} className="flex items-center justify-between">
							<span className="text-gray-700">#{idx + 1}</span>
							<span className="flex-1 px-3 truncate">{entry.displayName ?? entry.id}</span>
							<span className="font-medium">{entry.score}</span>
						</li>
					))}
					{leaderboard.length === 0 && (
						<li className="text-gray-500">No scores yet.</li>
					)}
				</ol>
			</div>
		</main>
	);
}
