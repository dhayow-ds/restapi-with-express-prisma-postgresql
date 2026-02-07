import express from 'express'
import cors from 'cors'
import morgan from "morgan";
import {prisma} from "./lib/prisma";

const app = express();
app.use(cors())
app.use(morgan('tiny'))

app.use(express.json())

app.get('/users', async (req, res) => {
    const users = await prisma.user.findMany()
    res.json(users)
})
app.get("/posts", async (req, res) => {
    const posts = await prisma.post.findMany()
    res.json(posts)
});
app.get("/feed", async (req, res) => {
    const posts = await prisma.post.findMany({
        where: { published: true },
        include: { author: true },
    });
    res.json(posts);
})
app.get("/posts/:id", async (req, res) => {
    const { id } = req.params;
    const post = await prisma.post.findUnique(
        { where: { id: Number(id) } }
    );
    res.json(post)
})
app.post("/users", async (req, res) => {
    const user = await prisma.user.create({
        data: {...req.body},
    });
    res.json(user);
})

//Create a post
app.post("/posts", async (req, res) => {
    const {title, content, authorId} = req.body;
    const post = await prisma.post.create({
        data: {title, content, author: {connect: {id: authorId}}}
    })
    res.json(post)
})

//Update a post
app.put("/posts/publish/:id", async (req, res) => {
    const {id} = req.params;
    const post = await prisma.post.update({
        where: {id: Number(id)},
        data: {...req.body}
    })
    res.json(post)
})

//Delete a post
app.delete("/posts/:id", async (req, res) => {
    const {id} = req.params;
    const post = await prisma.post.delete({
        where: {id: Number(id)}
    });
    res.json({message: "Post deleted", post})
})
export default app;