const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [];








app.get('/whoami',(req,res)  =>{
    res.set('Content-Type', 'application/json');
    res.status(200).json({
        studentNumber:"2602031"
    });
} );

app.get('/books',(req,res) => {
    res.set('Content-Type', 'application/json');
    res.status(200).json(books)
})

app.post('/books',(req,res) => {
    res.set('Content-Type', 'application/json');
    if(!req.body.id || !req.body.title){res.status(400).json({"error":"Missing required fields"})}
    body = req.body;
    books.push(body);
    res.status(201).json({body});
});

app.get('/books/:id',(req,res)=>{
    res.set('Content-Type', 'application/json');
    const {id} = req.params;
    books.forEach((element) =>{
        if(element.id === id){res.status(200).json(element);}
    });
    res.status(404).json({"error":"Book not found"})
});

app.put('/books/:id',(req,res) =>{
    res.set('Content-Type', 'application/json');
    const {id} = req.params;
    books.forEach((element) => {
        if(element.id === id){
            Object.assign(element,req.body);
            res.status(201).json(element);
        }
    });
    res.status(404).json({"error":"Book not found"});
});


app.delete('/books/:id', (req,res) => {
    res.set('Content-Type', 'application/json');
    const {id} = req.params;
    books.forEach((element,ind) => {
        if(element.id === id){
            books.splice(ind,1);
            res.status(200).end();
        }
    });
        res.status(404).json({"error":"Book not found"})
});


app.post('/books/:id/details',(req,res) => {
    res.set('Content-Type', 'application/json');
    const {id}  = req.params;
    books.forEach((element) => {
        if(element.id === id){
            element.details.push(req.body);
            res.status(201).json(element);
        }
    });
        res.status(404).json({"error":"Book not found"});
});

app.delete('/books/:id/details/:detailId', (req,res) => {
    res.set('Content-Type', 'application/json');
    const id = req.params.id;
    const detailId = req.params.detailId;
    books.forEach((element) => {
        if(element.id === id){
            element.details.forEach((detail,ind) => {
                if(detailId === detail.id){
                    element.details.splice(ind,1);
                    res.status(200).end();
                }
            });
        }

    });
    res.status(404).json({"error":"Book or detail not found"});
});

//Your routes here



app.listen(PORT, ()=> {
    console.log(`Server running on port ${PORT}`);
});
