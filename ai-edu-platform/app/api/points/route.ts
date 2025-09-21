import { NextRequest, NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';

export async function GET(req: NextRequest) {
	try {
		const { searchParams } = new URL(req.url);
		const userId = searchParams.get('userId');
		const limitParam = searchParams.get('limit');
		const limit = limitParam ? Math.min(Number(limitParam), 100) : 100;

		if (!userId) {
			// Return top leaderboard
			const snapshot = await adminDb
				.collection('points')
				.orderBy('score', 'desc')
				.limit(limit)
				.get();
			const data = snapshot.docs.map(d => ({ id: d.id, ...(d.data() as any) }));
			return NextResponse.json({ leaderboard: data });
		}

		const doc = await adminDb.collection('points').doc(userId).get();
		if (!doc.exists) {
			return NextResponse.json({ score: 0, rank: null });
		}

		const score = (doc.data() as any)?.score ?? 0;

		// Compute rank by counting higher scores
		const higher = await adminDb
			.collection('points')
			.where('score', '>', score)
			.get();
		const rank = higher.size + 1;

		return NextResponse.json({ score, rank });
	} catch (error: any) {
		return NextResponse.json({ error: error?.message ?? 'Error' }, { status: 500 });
	}
}

export async function POST(req: NextRequest) {
	try {
		const body = await req.json();
		const userId: string | undefined = body?.userId;
		const delta: number | undefined = body?.delta;
		const absolute: number | undefined = body?.absolute;

		if (!userId) {
			return NextResponse.json({ error: 'userId required' }, { status: 400 });
		}

		const ref = adminDb.collection('points').doc(userId);
		await adminDb.runTransaction(async tx => {
			const snap = await tx.get(ref);
			const current = (snap.exists ? (snap.data() as any)?.score : 0) ?? 0;
			const next = typeof absolute === 'number' ? absolute : current + (delta ?? 0);
			tx.set(ref, { score: next }, { merge: true });
		});

		const updated = await ref.get();
		const score = (updated.data() as any)?.score ?? 0;

		return NextResponse.json({ score });
	} catch (error: any) {
		return NextResponse.json({ error: error?.message ?? 'Error' }, { status: 500 });
	}
}
