const express = require('express');
const { console } = require('inspector');
const app = express();
app.use(function(req, res, next){
console.log("middle ware chala")
  next();

})
app.get("/", function(req,res){
  res.send("himanshu")
})
app.get("/about", function(req,res,next){
  return next(new Error("daskdk"))
})
// Error handler 
app.use((err, req, res, next)=>{
    console.error(err.stack)
    res.status(500).send('aap ka code galat hai ')
})
app.listen(3000, ()=>{
    console.log("server running on port 3000")
});