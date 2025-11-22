function registerListeners({ io, socket }) {
  try {
    socket.on("joinGroup", ({ groupId }) => {
      socket.join(groupId);
      console.log(`User with id: ${socket.id} successfully joined the group ${groupId}.`);
    });
    socket.on("leaveGroup", ({ groupId }) => {
      socket.leave(groupId);
      console.log(`User with id: ${socket.id} successfully left the group ${groupId}.`);
    });

    socket.on("newJoineNotification", ()=>{
         socket.broadcast.emit("newJoineWel", `Client ${socket.id} joined the chat`)
    });
  } catch (error) {
    console.log("Error while registering events");
  }
}

module.exports = {
  registerListeners,
};
