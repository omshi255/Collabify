import { registerWhiteBoardNamespace } from "./whiteboard.js";
import { registerFeedNamespace } from "./feed.js";

export function registerSockets(io){
  registerFeedNamespace(io);
  registerWhiteBoardNamespace(io);
}