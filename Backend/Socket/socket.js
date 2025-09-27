
// import { Server } from "socket.io";
// import http from "http";
// import express from "express";
 

// const app = express();

// const server = http.createServer(app);

// const io = new Server(server,{
//     cors:{
//         origin:['http://localhost:5173'],
//         methods:["GET", "POST"],
//         credentials:true
//     }
// });

// const userSocketMap = {}; //{userId -> socketId}

// io.on('connection',(socket)=>{
//     console.log('User Connected', socket.id);

//     const userId = socket.handshake.query.userId

//     if(userId !== undefined){
//         userSocketMap[userId]=socket.id;
//     }

//     io.emit('getOnlineUsers', Object.keys(userSocketMap));

//     socket.on('disconnect',()=>{
//         console.log('user disconnected',socket.id);
//         delete userSocketMap[userId];
//         io.emit('getOnlineUsers', Object.keys(userSocketMap));
//     })
// });

// export {app, io, server};


//  import { Server } from "socket.io";

// let onlineUsers = [];

// export const initSocket = (server) => {
//     const io = new Server(server, {
//         cors: {
//             origin: "http://localhost:5173",
//             credentials: true
//         }
//     });

//     io.on("connection", (socket) => {
//         console.log('userConnected',socket.id);

//         const userId = socket.handshake.query.userId;

//         if (userId && !onlineUsers.includes(userId)) onlineUsers.push(userId);

//         io.emit("getOnlineUsers", onlineUsers);

//         socket.on("disconnect", () => {
//             if (userId) {
//                 onlineUsers = onlineUsers.filter(id => id !== userId);
//                 io.emit("getOnlineUsers", onlineUsers);
//             }
//         });
//     });

//     console.log("Socket.io initialized");
// };

// Socket/socket.js
// import { Server } from "socket.io";

// export const initSocket = (server) => {
//   const io = new Server(server, {
//     cors: {
//       origin: "http://localhost:5173",
//       methods: ["GET", "POST"],
//       credentials: true,
//     },
//   });

//   const userSocketMap = {}; // {userId: socketId}

//   io.on("connection", (socket) => {
//     console.log("User Connected:", socket.id);

//     const userId = socket.handshake.query.userId;

//     if (userId !== undefined) {
//       userSocketMap[userId] = socket.id;
//     }

//     io.emit("getOnlineUsers", Object.keys(userSocketMap));

//     socket.on("disconnect", () => {
//       console.log("User Disconnected:", socket.id);
//       delete userSocketMap[userId];
//       io.emit("getOnlineUsers", Object.keys(userSocketMap));
//     });
//   });
// };

//!=======
import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// HTTP server
const server = http.createServer(app);

// Socket.IO
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
        credentials: true,
    },
});

export const getReceiverSocketId = (receiverId) =>{
   return userSocketMap[receiverId]; 
}

const userSocketMap = {}; // { userId: socketId }

io.on("connection", (socket) => {
    console.log("User Connected:", socket.id);

    const userId = socket.handshake.query.userId;

    if (userId !== undefined) {
        userSocketMap[userId] = socket.id;
    }

    // Emit online users to all clients
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("disconnect", () => {
        console.log("User Disconnected:", socket.id);
        delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap));
    });
});

export { app, io, server };
