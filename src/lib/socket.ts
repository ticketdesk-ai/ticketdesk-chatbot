import { PartySocket } from 'partysocket';
import { API_HOST, storageKeys } from './config';
import { getLocalStorage } from '../utils/helper';

// One socket per chatbot for the page's lifetime, shared by every widget
// instance (and reused if the widget is closed and started again).
const sockets = new Map<string, PartySocket>();

export function getSocket(roomId: string, chatbotId: string): PartySocket {
  const key = `${chatbotId}_${roomId}`;
  let socket = sockets.get(key);
  if (!socket) {
    socket = new PartySocket({
      host: API_HOST,
      prefix: 'ws',
      party: 'chatroom',
      room: roomId,
      query: {
        chatbot_id: chatbotId,
        session_id: getLocalStorage(storageKeys(chatbotId).sessionId),
      },
    });
    sockets.set(key, socket);
  }
  return socket;
}
