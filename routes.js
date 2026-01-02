const express = require('express');
const app = express();

app.get("/:id", (req, res) => {
   console.log(req.params);
   console.log(req.query);
   
   
    res.send({
        "success": true,
        "info": "valid user " + req.query.name + " and id is " + req.query.id,
        "user":req.params
    })
})

app.listen(8081, () => {
    console.log("8081 started in routes");

})