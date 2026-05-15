// Usage: node set-admin-doc.js <USER_UID> <username> [displayName]
// Requires: `npm i firebase-admin` and GOOGLE_APPLICATION_CREDENTIALS env var pointing to service account JSON.

const admin = require('firebase-admin');

if (!process.argv[2] || !process.argv[3]) {
  console.error('Usage: node set-admin-doc.js <USER_UID> <username> [displayName]');
  process.exit(1);
}

const uid = process.argv[2];
const username = process.argv[3];
const displayName = process.argv[4] || username;

// Initialize using GOOGLE_APPLICATION_CREDENTIALS or pass path to credential file
admin.initializeApp({
  credential: admin.credential.applicationDefault(),
});

const db = admin.firestore();

async function run() {
  try {
    await db.collection('admins').doc(uid).set({
      username: username,
      role: 'admin',
      displayName: displayName,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
    console.log(`Created/updated admin doc for uid=${uid} username=${username}`);
    // Optional: also set a custom claim (not required by your current rules).
    // await admin.auth().setCustomUserClaims(uid, { admin: true });
    // console.log('Custom claim admin:true set for', uid);
    process.exit(0);
  } catch (err) {
    console.error('Failed to create admin doc:', err);
    process.exit(1);
  }
}

run();