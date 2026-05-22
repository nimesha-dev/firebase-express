var admin = require("firebase-admin");

const { getFirestore } = require("firebase-admin/firestore");

var serviceAccount = require("./secrets/project01-60dc6-firebase-adminsdk-fbsvc-76617c5163.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const firestoreDB = getFirestore();

module.exports = firestoreDB;

