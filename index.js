const express = require("express")
const mongoose = require("mongoose")

const app = express()
const Article = require("./models/Article") 

mongoose.connect(
        "mongodb://Abdalluh:Abdalluh123@ac-iatn1yd-shard-00-00.h8rdhmw.mongodb.net:27017,ac-iatn1yd-shard-00-01.h8rdhmw.mongodb.net:27017,ac-iatn1yd-shard-00-02.h8rdhmw.mongodb.net:27017/?ssl=true&replicaSet=atlas-58zdif-shard-0&authSource=admin&appName=MyFirstNodeJSCluster"
    )
    .then(() => {
        console.log("Connected successfully")
    })
    .catch(err => {
        console.log("Error with connecting with the DB", err)
    })

app.use(express.json())

app.get("/", (req, res) => {
    res.send("hello in node js project")
});

app.get("/numbers", (req, res) => {
    let numbers = "";
    for(let i = 0; i <= 100; i++){
        numbers += i + " - ";
    }
    // res.send(`the numbers are: ${numbers}`)

    // res.send(__dirname + "/views/numbers.ejs")
    //  res.sendFile(__dirname + "/views/numbers.ejs")
    res.render("numbers.ejs", {
        name: "Bod",
        numbers: numbers,
    })
});

app.get("/findSummation/:number1/:number2", (req, res) => {
    const num1 = req.params.number1;
    const num2 = req.params.number2;

    const total = Number(num1) + Number(num2);
    res.send(`the total is: ${total}`)
    // res.send(`the number are: ${num1} / ${num2}`);
})

app.get("/sayHello", (req, res) => {
    
    // console.log(req.query)
    // res.send(`Hello ${req.body.name}, Age is: ${req.query.age}`)
        res.json({
            name: req.body.name,
            age: req.query.age, 
            language: "Arabic"
        })
})

app.put("/test", (req, res) => {
    res.send("hello world")
});

app.post("/addComment", (req, res) => {
    res.send("post request on add comment")
});

app.delete("/testingDelete", (req, res) => {
    res.send("delete request")
});

// ====== Article ENDPOINT=== 
app.post("/articles", async(req, res) => { 
    const newArticle = new Article();

    const artTitle = req.body.articleTitle
    const artBody = req.body.articleBody

    newArticle.title = artTitle;
    newArticle.body = artBody;
    newArticle.numberOfLikes = 0;
    await newArticle.save();

    res.json(newArticle);
});

app.get("/articles", async(req, res) => {
    const articles = await Article.find()
    console.log("the articles are", articles)
    res.json(articles)
});

app.get("/articles/:articleId", async(req, res) => {

    const id = req.params.articleId;
    try{
        const article = await Article.findById(id)
        res.json(article)
        return;
    }catch(error){
        console.log("error while reading article of id", id);
        return res.send("error")
    }

  });
app.delete("/articles/:articleId", async (req, res) => {
        const id = req.params.articleId;

        try{
            const article = await Article.findByIdAndDelete(id)
            res.json(article)
            return;
        }catch(error){
            console.log("error while reading article of id", id);
            return res.json(error)
        }
    
});

app.get("/showArticles", async (req, res) => {
    const articles = await Article.find()

    res.render("articles.ejs", {
        allArticles: articles,
    })    
})
app.listen(3000, () => {
    console.log("I am listening in port 3000")
});