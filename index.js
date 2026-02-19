const express = require("express")
const uuid = require('uuid')
const port = 3000

const app = express()
app.use(express.json())

/*
    - Query params => meusite.com/users?name=riquelme&age=24 // FILTROS
    - Route params => /users/2   // BUSCAR, DELETAR OU ATUALIZAR ALGO ESPECÍFICO
    - Request Bory => { name: "Riquelme", "age":}

    - GET          => Buscar informação no Back-end
    - POST         => Criar informação no Back-end
    - PUT / PATCH  => Alterar / Atualizar informação no Back-end
    - DELETE       => Deletar informação no Back-end

    - Middleware => INTERCEPTADOR => Tem o poder de parar ou alterar dados da requisição
*/

// QUERY PARAMS

/*app.get('/users', (request, response) => {
    // const name = request.query.name
    // const age = request.query.age
    const {name, age} = request.query // Padrão (Destructuring Assignment)

    // return response.json({name: name, age: age})
    return response.json({name, age})    // PODE SER USADO QUANDO OS VALORES SÃO IGUAIS)
})*/

// ROUTE PARAMS

/*app.get('/users/:id', (request, response) => {
    const {id} = request.params

    console.log(id)

    return response.json({id})
})*/

// Requesty Body

/*app.get('/users', (request, response) => {
    const {name, age} = request.body

    return response.json({name, age})
})*/


const users = []

const checkUserId = (request, response, next) => {
    const {id} = request.params

    const index = users.findIndex(user => user.id === id)

    if (index < 0){
        return response.status(404).json({error: "User not found"})
    }

    request.userIndex = index
    request.userId = id

    next()
}

app.get('/users', (request, response) => {
    return response.json(users)
})

app.post("/users", (request, response) => {
    const {name, age} = request.body
    const user = {id: uuid.v4(), name, age}

    users.push(user)

    return response.status(201).json(user)
})

app.put("/users/:id",checkUserId, (request, response) => {
    const {name, age} = request.body
    const index = request.userIndex
    const id = request.userId

    const updatedUser = {id, name, age}
    users[index] = updatedUser

    return response.json(updatedUser)
})

app.delete("/users/:id",checkUserId, (request, response) => {
    const index = request.userIndex

    users.splice(index, 1)

    return response.status(204).json()
})


app.listen(port, () => {
    console.log(`🚀 Server startet on port ${port}`)
})
