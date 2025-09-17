export function registerWhiteBoardNamespace(io){
  const board = io.of("/whiteboard");
  board.on("connection",socket =>{
    const {boardId = "default"} = socket.handshake.query || {};
    socket.join(boardId);

    socket.on("draw:stroke", data=>{
      socket.to(boardId).emit("draw:stroke", data);
    });

    socket.on("draw:clear", ()=>{
      socket.to(boardId).emit("draw:clear");
    });
  });
}