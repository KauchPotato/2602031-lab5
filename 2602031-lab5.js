const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json);

let books = [];










//Your routes here



app.listen(PORT, ()=> {
    console.log(`Server running on port ${PORT}`);
});

app.get('/whoami',(req,res)  =>{
    res.status(200).json({
        "studentNumber": "2602031"
    });
} );
