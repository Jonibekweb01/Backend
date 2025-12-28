const express = require("express")
const router = express.Router()
const postController = require("../controllers/post.control")

router.get("/", postController.getData)


module.exports = router;