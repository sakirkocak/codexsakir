import { getApps, initializeApp, cert, App } from 'firebase-admin/app';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import { getFirestore as getAdminFirestore } from 'firebase-admin/firestore';

let app: App;

if (!getApps().length) {
	const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
	const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
	let privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY;

	if (privateKey && privateKey.includes('\\n')) {
		privateKey = privateKey.replace(/\\n/g, '\n');
	}

	app = initializeApp({
		credential: cert({ projectId, clientEmail, privateKey })
	});
} else {
	app = getApps()[0]!;
}

export const adminAuth = getAdminAuth(app);
export const adminDb = getAdminFirestore(app);
