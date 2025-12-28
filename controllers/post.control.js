const postModel = require("../models/post.model");

class PostController {
  async getData(req, res) {
    try {
      const allPosts = await postModel.find();
      res.status(200).json(allPosts);
    } catch (error) {
      console.log(error.message);
    }
  }
  async postData(req, res) {
    const { title, body } = req.body;
    const newPost = await postModel.create({ title, body });
    res.status(201).json(newPost);
  }
}

module.exports = new PostController();
