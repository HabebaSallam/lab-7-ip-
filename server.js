const express = require('express');
const app = express();

app.use(express.json()); 

let posts = [];
let currentId = 1;

//CREATE POST
app.post('/posts', (req, res) => {
    const { content, author } = req.body;

    if (!content || !author) {
        return res.status(400).json({ message: "Content and author required" });
    }

    const newPost = {
        id: currentId++,
        content,
        author
    };

    posts.push(newPost);
    res.status(201).json(newPost);
});

// GET ALL POSTS
app.get('/posts', (req, res) => {
    res.json(posts);
});

// GET POST BY ID
app.get('/posts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
});

// UPDATE POST
app.put('/posts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    const { content, author } = req.body;

    if (content) post.content = content;
    if (author) post.author = author;

    res.json(post);
});

// DELETE POST
app.delete('/posts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = posts.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Post not found" });
    }

    const deletedPost = posts.splice(index, 1);
    res.json(deletedPost[0]);
});

// START SERVER
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});