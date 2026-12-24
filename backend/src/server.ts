import { createServer } from "node:http";
import { initializeIo } from "./io.js";
import { LOCAL_USER_ID } from "./constants.js";
import { app } from "./app.js";

const server = createServer(app);
export const io = initializeIo(server);
export { LOCAL_USER_ID };

server.listen(3000, () => {
  console.log("Server running on port 3000");
});

io.on("connection", (socket) => {
  console.log("a user connected");
  const userId = LOCAL_USER_ID;
  socket.join(userId);

  socket.on("disconnect", () => {
    console.log("user disconnected");
  });
});
