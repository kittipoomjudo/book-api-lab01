const express = require('express');
const app = express();
const PORT = 3000;

const usersRouter = require('./route/users');
const booksRouter = require('./route/books');

app.use(express.json());

app.get('/', (req,res) => {
    res.send("Hello world");
});
// ใช้ router
app.use('/api/users', usersRouter);
app.use('/api/books', booksRouter);


app.listen(PORT,() => {
    console.log("Server is running on http://localhost: " +PORT);
});
