// import json-server
const jsonServer=require('json-server')

// 5.import cors
const cors=require('cors')

// create a server using json server
const server = jsonServer.create()

// setup middleware
const middleware=jsonServer.defaults()

// setup routes
const route=jsonServer.router('db.json')

// implementiing Use
server.use(cors())
server.use(middleware)
server.use(route)

// create port
const PORT = process.env.PORT || 5000

// start server
server.listen(PORT,()=>{
    console.log("Server running on port:",PORT);
    
})