const express = require('express');
const app = express();

let student=[{
"name":"shiv",
"id":1001,
"token":"shiv@1234"} ,{"name":"Shubham",
"id":1002,
"token":"shubham@1234"},{"name":"Aditi",
"id":1003,
"token":"aditi@1234"},{"name":"tariq",
"id":1004,
"token":"tariq@1234"}]

let users=[{
  "userName": "Shyam",
  "userId": 1002,
  "userEmail": "shyam@abc.com",
  "userRole": "normalUser",
  "userLikes": ["travel", "music", "sports", "movies"],
  "token": ""
},
{
  "userName": "Aman",
  "userId": 1003,
  "userEmail": "aman@abc.com",
  "userRole": "admin",
  "userLikes": ["coding", "tech", "books"],
  "token": ""
},
{
  "userName": "Riya",
  "userId": 1004,
  "userEmail": "riya@abc.com",
  "userRole": "normalUser",
  "userLikes": ["fashion", "dance", "cooking"],
  "token": ""
},
{
  "userName": "Karan",
  "userId": 1005,
  "userEmail": "karan@abc.com",
  "userRole": "moderator",
  "userLikes": ["gaming", "gym", "photography"],
  "token": ""
},
{
  "userName": "Neha",
  "userId": 1006,
  "userEmail": "neha@abc.com",
  "userRole": "normalUser",
  "userLikes": ["yoga", "baking", "travel"],
  "token": ""
},
{
  "userName": "Vikram",
  "userId": 1007,
  "userEmail": "vikram@abc.com",
  "userRole": "normalUser",
  "userLikes": ["cars", "sports", "movies"],
  "token": ""
},
{
  "userName": "Sneha",
  "userId": 1008,
  "userEmail": "sneha@abc.com",
  "userRole": "admin",
  "userLikes": ["art", "reading", "cooking"],
  "token": ""
},
{
  "userName": "Rohit",
  "userId": 1009,
  "userEmail": "rohit@abc.com",
  "userRole": "normalUser",
  "userLikes": ["cricket", "coding", "music"],
  "token": ""
},
{
  "userName": "Pooja",
  "userId": 1010,
  "userEmail": "pooja@abc.com",
  "userRole": "normalUser",
  "userLikes": ["movies", "writing", "makeup"],
  "token": ""
},
{
  "userName": "Arjun",
  "userId": 1011,
  "userEmail": "arjun@abc.com",
  "userRole": "moderator",
  "userLikes": ["fitness", "games", "tech"],
  "token": ""
}
]
app.use(express.json());
app.use("/post",(req,res,next)=>{
     student.push(req.body);
     next();
})

app.use("/put",(req,res,next)=>{
     let user=student.find(user=>user.token===req.body.token);
     user.name=req.body.name;
     for(let i=0;i<student.length;i++){
        if(student[i].token==user.token){
            student[i]=user;
        }
     }
    //  student.push(req.body);
     next();
})
app.use((req, res, next) => {
    if (req.body.token === '' || req.body.name === '') {
        const err = new Error("Fields cannot be empty");
        return next(err);
    }

    next();
});
app.use((req, res, next) => {
     let user=student.find(user=>user.token===req.body.token);
    if (user === undefined) {
        const err = new Error("Invalid Token");
        return next(err);
    }
    req.myData=user
    next();
})
app.use((err, req, res, next) => {
    res.send(err.message);
})
app.get("/", (req, res) => {
    users.=req.body.token+"gghjffd"
    res.send({
        "success": true,
        "info": "valid user " + req.body.name + " and id is " + req.body.id,
        "user":req.myData
    })
})

app.get("/all", (req, res) => {
    res.send({
        "success": true,
        "info": "valid user " + req.body.name + " and id is " + req.body.id,
        "user":student
    })
})

app.post("/post", (req, res) => {
   
    res.send({
        "success": true,
        "info": "valid user " + req.body.name + " and id is " + req.body.id,
        "user":req.myData
    })
})

app.put("/put", (req, res) => {
   
    res.send({
        "success": true,
        "info": "valid user " + req.body.name + " and id is " + req.body.id,
        "user":req.myData
    })
})
app.delete("/", (req, res) => {
   let user=student.find(user=>user.token===req.body.token);
     
     for(let i=0;i<student.length;i++){
        if(student[i].token==user.token){
            student[i]="";
        }
     }
    res.send({
        "success": true,
        "info": "valid user " + req.body.name + " and id is " + req.body.id,
        "user":req.myData
    })
})
app.listen(8081, () => {
    console.log("8081 started");

})