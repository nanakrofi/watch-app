import type { Server as HttpServer } from "node:http";
import { Server } from "socket.io";

export const initializeIo = (server: HttpServer) => {
  try {
    return new Server(server, {
      cors: {
        origin: "http://localhost:5173",
      },
    });
  } catch (error) {
    throw new Error("Failed to initialize Socket.IO", {
      cause: error,
    });
  }
};
