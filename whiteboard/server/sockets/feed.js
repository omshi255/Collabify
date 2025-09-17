export function registerFeedNamespace(io){ //io is the socket.io server object
 const feed = io.of("/feed") //using the of() method we are trying to create/retrieve a namespace or a room
 feed.on("connection", socket =>{
  const {user = "guest"} = socket.handshake.query || {};
  socket.data.user = user; 

  //in the presence of the user
  socket.broadcast.emit("presence: join", {user, id: socket.id})

  //typing notification
  socket.on("typing", payload => {
    socket.broadcast.emit("typing", {user, ...payload})
  });

  //even to broadcast crud updates intoa live room
  socket.on("activity", evt =>{
    feed.emit("activity", {at: Date.now(), user, ...evt});
  })

  socket.on("disconnect", ()=>{
    socket.broadcast.emit("presence: leave", {user, id: socket.id})
  })
 }) 
}