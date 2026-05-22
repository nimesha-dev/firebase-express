var express = require('express');
var router = express.Router();

const firestoreDB = require("../firebaseinit");

/* GET users listing. */
router.get('/', async function (req, res, next) {
  try {
    const snapshot = await firestoreDB.collection("users").get();
    const users = snapshot.docs.map(function (doc) {
      return Object.assign({ id: doc.id }, doc.data());
    });

    console.log("GET /users ->", users);
    res.json(users);
  } catch (error) {
    next(error);
  }
});

router.post("/", async function (req, res, next) {
  const body = req.body;

  console.log(body);

  const collectionRef = firestoreDB.collection("users");
  const documentRef = collectionRef.doc();

  await documentRef.set(body);

  res.send("POST request");
});

module.exports = router;
