require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const app = express();

const Person = require('./models/Person');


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
    Person.find({}).then(persons => {
        response.json(persons);
    })
})



app.get('/api/persons/:id',(request,response) => {
    Person.findById(request.params.id).then(person => {
        response.json(person);
    })
})

app.delete('/api/persons/:id',(request,response) => {
    Person.findByIdAndDelete(request.params.id)
    .then(person => {
        response.status(204).end();
    })
    .catch(error => next(error));
})


app.post('/api/persons',(request,response) => {
    const body = request.body;
    if(!body.name || !body.number){
        return response.status(400).json({
            error:'name or number missing',
        })
    }
    const person = new Person({
        name:body.name,
        number:body.number,
    })
    person.save().then(savedPerson => {
        response.json(savedPerson);
    })
})

app.get('/info',(request,response) => {
    response.send(`<p> Phonebook has info for ${persons.length} people</p><br>${new Date().toString()}`);
})

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})