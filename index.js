const express=require('express');

const app=express();
app.use(express.json());
function m1(req,res,next){
    // console.log(req);

    console.log(req.body.token);
    
    req.myData="Data from  middleware 1" +req.method+" = " + req.url;
    
    console.log("Middleware 1 executed " +req.method);
   
    next();
    
};
app.use(m1);



app.use((req,res,next)=>{
    console.log("Middleware 2 executed "+ req.method);
    console.log(req.myData);
    req.myData +=" Binding new data from middleware 2";
    
    next();
    
})


app.get("/",(req,res)=>{
    console.log(req.body.id +" / executed");
    
    res.send(req.myData);
});

app.listen(8080,()=>{
    console.log("8080 started");
    
})