import express from 'express' ;
import connect_DB from './src/database/index.js' ;

const app = express() ;

app.get('/' , (req,res)=>{
    res.send("This Is Wetube Backend Home Page") ;
})

app.listen(process.env.PORT , ()=>{
    console.log("Listening Started On : " + process.env.PORT) ;
}) ;

connect_DB() ;