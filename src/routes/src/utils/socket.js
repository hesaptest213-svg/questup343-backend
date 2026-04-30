import { Server } from "socket.io";

let ioInstance = null;

export function initSocket(server) {
  ioInstance = new Server(server, {
    cors: {
      origin: true,
      credentials: true
    }
  });

  ioInstance.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    socket.on("join_city_room", (data) => {
      if (data?.city) {
        socket.join(`city:${data.city}`);
      }
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });
  });

  return ioInstance;
}

export function getIO() {
  return ioInstance;
}

export function emitToCity(city, eventName, payload) {
  if (!ioInstance || !city) return;
  ioInstance.to(`city:${city}`).emit(eventName, payload);
}

export function emitToAll(eventName, payload) {
  if (!ioInstance) return;
  ioInstance.emit(eventName, payload);
}

export default {
  initSocket,
  getIO,
  emitToCity,
  emitToAll
};
