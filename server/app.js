const dotenv = require("dotenv");
const cors = require("cors");
const { Server } = require("socket.io");
dotenv.config({ path: "./.env" });
require("./config/db");
const { registerListeners } = require("./sockets/index");

//socket setup

const express = require("express");
const router = require("./router/index");
const { HandleError } = require("./middleware/errorHandler");

// const { webhookRoute } = require("./router/webhookRoute");

const PORT = process.env.PORT ? process.env.PORT : 3000;

const app = express();

const { createServer } = require("http");
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  socket.on("message", (data) => {
    console.log("data====>", data);
    console.log(`User connected ${socket.id}`)
    const { roomId, message, isBroadcast, markEveryOne, groupId } = data;
    if (markEveryOne) {
      return io.emit("recieveClientMsg", message);
    }
    if (isBroadcast) {
      return socket.broadcast.emit("recieveClientMsg", message);
    }
    if (roomId) {
      return socket.to(roomId).emit("recieveClientMsg", message);
    };

    if(groupId){
      return io.to(groupId).emit("recieveClientMsg", message);
    }
    socket.emit("recieveClientMsg", message);
  });

  socket.on("disconnect", (reason) => {
    console.log("User disconnected for some reason", reason);
  });

  socket.on("disconnecting", (reason) => {
    for (const room of socket.rooms) {
      if (room !== socket.id) {
        socket.to(room).emit("user has left", socket.id);
      }
    }
  });

  registerListeners({ socket, io });
});

app.use(express.json());
// for using data from req body;
app.use(
  cors({
    origin: "*",
  })
);

app.use("/", router);
app.use(HandleError);
server.listen(PORT, () => {
  console.log(`app listing on PORT ${PORT}`);
});
