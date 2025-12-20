const express = require('express');

const app = express ()

// app.use((req, res) => {
//     res.send("hello world...............!")
// })

  

app.get('/user',(req,res)=>{
    res.send({firstName  : "Anurag", Lastname : "Joshi"})
})

app.post('/user',(req,res)=>{
   console.log("save data to data base");
   res.send("Data successfully save to database")
})

app.delete('/user',(req,res)=>{
   res.send("deleted data successfully ")
})

app.listen(7777, () => {
    console.log("server is successfully  listening port 7777...........")

})