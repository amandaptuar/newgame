const express = require('express')
const app = express()
const http = require('http')
const {Server} = require('socket.io')
const cors  = require('cors')

app.use(cors())


const server = http.createServer(app)
const io = new Server(server ,{
    cors : {
        origin : "*",
        methods : ["GET","POST"], 
        credentials : true
    }
})

io.on('connection',(socket) => {
    console.log(`user connected : ${socket.id}` )

    socket.on('message' , ({to , from}) => {
        console.log(`message recived from ${from} to ${to}`)
        socket.to(to).emit('message' , "we got a message") 
    })

    socket.on("join-room",(room) => {
      console.log(room)
      socket.join(room)
      socket.emit('room-joining',`${socket.id} has joinedd ${room} successfully`)
      console.log(`${socket.id} has joinedd ${room} successfully`)
    })

    socket.on('grp-message',({to,from,msg}) => {
        io.to(to).emit('grp-message', {from,msg})
    })

    socket.on('move-made',({to , move , turn}) => {
        socket.to(to).emit('move',{move , turn})
    })


     socket.on('msg',({to , msg}) => {
        socket.to(to).emit('user-turn',msg)
    })

    socket.on('winner-msg',({to}) => {
        socket.to(to).emit('check-winner','hey check the winner')
    })

    socket.on('xvalue' , ({to}) => {
        socket.to(to).emit('setxvalue' , 'set new x value')
    })

    socket.on('yvalue' , ({to}) => {
        socket.to(to).emit('setyvalue' , 'set new y value')
    })

    socket.on('zvalue' , ({to}) => {
        socket.to(to).emit('setzvalue' , 'set new z value')
    })

    socket.on('setarray' , ({to}) => {
        socket.to(to).emit('null' , 'setarray to null')
    })

    socket.on('array-change' , ({to}) => {
        socket.to(to).emit('array-changed' , 'array has changed')
    })

    // socket.on('setplayer1' , ({to , msg}) => {
    //     socket.to(to).emit('player1' , msg)
    // })

    //  socket.on('setplayer2' , ({to , msg}) => {
    //     socket.to(to).emit('player2' , msg)
    // })
})

app.get('/', (req,res) => {
    res.send('working')
})

server.listen(3000,() => {
    console.log('connected to server')
})