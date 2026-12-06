const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const app = express();

let persons = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
];

morgan.token('body',(req) => {
    return req.method==='POST'
    ? JSON.stringify(req.body)
    : "";
});

app.use(express.static('dist'));
app.use(express.json());
app.use(cors());
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'));


app.get('/api/persons',(request,response) => {
    response.json(persons)
})



app.get('/api/persons/:id',(request,response) => {
    const id = request.params.id;
    const person = persons.find((x) => x.id === id);
    if(person){
        response.json(person);
    }
    else {
        response.status(404).end();
    }
})

app.delete('/api/persons/:id',(request,response) => {
    const id = request.params.id;
    persons = persons.filter(x => x.id != id);
})


app.post('/api/persons',(request,response) => {
    const id = Math.floor(Math.random() * 10000);
    const person = request.body;
    person.id = id;

    if(person.number && person.name){
        if(!(persons.some((x) => x.name === person.name))){
            persons = persons.concat(person);
            response.json(person);
        }
        else{
            response.json({"error" : "name must be unique"});
        }
    }
    else {
        response.json({"error" : "Request must contain both number and name"});
    }
})

app.get('/info',(request,response) => {
    response.send(`<p> Phonebook has info for ${persons.length} people</p><br>${new Date().toString()}`);
})

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})