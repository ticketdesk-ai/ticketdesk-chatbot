import { useState, useCallback, useEffect, useRef } from 'react';
import type {
  Message,
  ChatSession,
  ChatState,
  ChatBotConfig,
  CustomerProfile,
  FeedbackRating,
  ProfileField,
} from '../types/widget';
import {
  generateId,
  getLocalStorage,
  setLocalStorage,
} from '../utils/helper';
import { NOTIFICATION_SOUND_URL, storageKeys } from '../lib/config';
import { getSocket } from '../lib/socket';

const DEFAULT_CONFIG: ChatBotConfig = {
  name: 'Chat with us',
  color: '#3b82f6',
  shape: 'round',
  position: 'bottom-right',
  welcome_message: 'Hi there!',
  fields: ['email'],
  suggestions: [],
};

// The typing indicator hides itself if no message follows within this time.
const TYPING_TIMEOUT_MS = 10_000;
const TYPING_THROTTLE_MS = 3_000;

interface UseChatHookOptions {
  roomId: string;
  chatbotId: string;
  isOpen: boolean;
}

export function useChatHook({ roomId, chatbotId, isOpen }: UseChatHookOptions) {
  const socket = getSocket(roomId, chatbotId);
  const keys = storageKeys(chatbotId);

  const [config, setConfig] = useState<ChatBotConfig>(DEFAULT_CONFIG);
  const [isLoading, setIsLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(
    socket.readyState === WebSocket.OPEN
  );
  const [messages, setMessages] = useState<Message[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(() =>
    getLocalStorage(keys.sessionId)
  );
  const [clientId, setClientId] = useState<string | null>(() =>
    getLocalStorage(keys.clientId)
  );
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<ChatSession | null>(
    null
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  // Latest reply that arrived while the window was closed (launcher preview)
  const [unreadPreview, setUnreadPreview] = useState<Message | null>(null);
  const [isJoining, setIsJoining] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(
    () => getLocalStorage(keys.sound) !== 'off'
  );
  const [chatState, setChatState] = useState<ChatState>({
    lastActive: undefined,
    isTyping: false,
    operators: [],
  });

  // Mirrors of state for the socket listener and callbacks, so the listener
  // is attached once per socket and never sees stale values.
  const configRef = useRef(config);
  const sessionIdRef = useRef(sessionId);
  const clientIdRef = useRef(clientId);
  const selectedSessionRef = useRef(selectedSession);
  const isOpenRef = useRef(isOpen);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;
  configRef.current = config;
  sessionIdRef.current = sessionId;
  clientIdRef.current = clientId;
  selectedSessionRef.current = selectedSession;
  isOpenRef.current = isOpen;

  // The session this socket connection has joined, or 'pending' while a
  // join is in flight. The server only routes replies to a connection after
  // it joins, so this is used to re-join after a reconnect.
  const joinedSessionRef = useRef<string | 'pending' | null>(null);
  // The chat shown before "New chat", restored if the server refuses it
  const newChatFallbackRef = useRef<{
    joined: string;
    messages: Message[];
    session: ChatSession | null;
  } | null>(null);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const send = useCallback(
    (payload: Record<string, unknown>) => {
      socket.send(JSON.stringify({ chatbot_id: chatbotId, ...payload }));
    },
    [socket, chatbotId]
  );

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      setUnreadPreview(null);
    }
  }, [isOpen]);

  useEffect(() => {
    const clearTyping = () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = null;
      }
      setChatState((prev) =>
        prev.isTyping ? { ...prev, isTyping: false } : prev
      );
    };

    const playNotification = () => {
      if (!soundEnabledRef.current) return;
      if (!audioRef.current) {
        audioRef.current = new Audio(NOTIFICATION_SOUND_URL);
        audioRef.current.volume = 0.25;
      }
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    };

    const withWelcome = (list: Message[]): Message[] => {
      const { suggestions, welcome_message } = configRef.current;
      // Suggestion buttons replace the welcome message.
      if (suggestions?.length || !welcome_message) return list;
      return [
        {
          id: 'welcome',
          from: 'agent',
          content: welcome_message,
          type: 'text',
          timestamp: list[0]?.timestamp ?? Date.now(),
        },
        ...list,
      ];
    };

    const handleEvent = (event: any) => {
      const { type, data, error } = event ?? {};
      if (error) {
        // Errors before config arrives (domain not allowed, blocked) keep the
        // widget hidden; log why so site owners can debug the embed.
        console.warn(`[Ticketdesk AI] ${error}`);
        if (joinedSessionRef.current === 'pending') {
          joinedSessionRef.current = null;
          setIsJoining(false);
          // "New chat" was refused (e.g. the daily limit): the connection is
          // still on the previous chat, so show that one again.
          const previous = newChatFallbackRef.current;
          if (previous) {
            joinedSessionRef.current = previous.joined;
            setMessages(previous.messages);
            setSelectedSession(previous.session);
          }
        }
        newChatFallbackRef.current = null;
        setErrorMessage(error);
        return;
      }

      switch (type) {
        case 'session:connected':
          configRef.current = { ...configRef.current, ...data?.config };
          setConfig(configRef.current);
          setIsLoading(false);
          // Reconnected after a network drop: join the session again so
          // replies keep arriving.
          if (joinedSessionRef.current && joinedSessionRef.current !== 'pending') {
            send({
              type: 'session:join',
              session_id: joinedSessionRef.current,
              client_id: clientIdRef.current,
            });
          }
          break;

        case 'session:joined': {
          if (data.session_id) {
            joinedSessionRef.current = data.session_id;
            setSessionId(data.session_id);
            setLocalStorage(keys.sessionId, data.session_id);
          }
          if (data.client_id) {
            setClientId(data.client_id);
            setLocalStorage(keys.clientId, data.client_id);
          }
          newChatFallbackRef.current = null;
          setMessages(withWelcome(data.messages || []));
          setSelectedSession(data.session ?? null);
          setIsJoining(false);
          setErrorMessage(null);
          setChatState((prev) => ({
            ...prev,
            ...(data.last_active && { lastActive: data.last_active }),
            ...(data.operators && { operators: data.operators }),
          }));
          break;
        }

        case 'session:updated':
          if (data?.session_id && data.session_id === sessionIdRef.current) {
            setSelectedSession((prev) =>
              prev ? { ...prev, ...data.session } : prev
            );
          }
          break;

        case 'session:list':
          setSessions(data.sessions || []);
          break;

        case 'message:typing':
          setChatState((prev) => ({ ...prev, isTyping: true }));
          if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
          typingTimeoutRef.current = setTimeout(clearTyping, TYPING_TIMEOUT_MS);
          break;

        // Spelled this way by the API.
        case 'message:recieved': {
          const message: Message | undefined = data?.message;
          if (!message) break;
          if (
            data.session_id &&
            sessionIdRef.current &&
            data.session_id !== sessionIdRef.current
          ) {
            break;
          }
          setMessages((prev) =>
            message.id && prev.some((m) => m.id === message.id)
              ? prev
              : [...prev, message]
          );
          clearTyping();
          if (message.from === 'ai' || message.from === 'operator') {
            if (!isOpenRef.current) {
              setUnreadCount((n) => n + 1);
              setUnreadPreview(message);
            }
            if (!isOpenRef.current || document.hidden || !document.hasFocus()) {
              playNotification();
            }
          }
          break;
        }

        case 'operator:list':
          if (data?.operators) {
            setChatState((prev) => ({ ...prev, operators: data.operators }));
          }
          break;

        case 'message:read':
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === data.message_id ? { ...msg, status: data.status } : msg
            )
          );
          break;

        default:
          // Ignore events this version doesn't use.
          break;
      }
    };

    const onMessage = (e: MessageEvent) => {
      try {
        handleEvent(JSON.parse(e.data));
      } catch (err) {
        console.warn('[Ticketdesk AI] Invalid message from server', err);
      }
    };
    const onOpen = () => setIsConnected(true);
    const onClose = () => setIsConnected(false);

    socket.addEventListener('message', onMessage);
    socket.addEventListener('open', onOpen);
    socket.addEventListener('close', onClose);
    return () => {
      socket.removeEventListener('message', onMessage);
      socket.removeEventListener('open', onOpen);
      socket.removeEventListener('close', onClose);
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, [socket, send, keys.sessionId, keys.clientId]);

  // `profile`: contact details from the pre-chat form, saved before the
  // message so the team (and the AI) see them with the first message.
  const sendMessage = useCallback(
    (msg: Message, profile?: CustomerProfile): boolean => {
      const message: Message = { ...msg, id: msg.id ?? generateId() };
      const upsert = (m: Message) =>
        setMessages((prev) =>
          prev.some((x) => x.id === m.id)
            ? prev.map((x) => (x.id === m.id ? m : x))
            : [...prev, m]
        );

      const currentSession = sessionIdRef.current;
      if (!currentSession || joinedSessionRef.current !== currentSession) {
        upsert({ ...message, status: 'failed' });
        setErrorMessage('Still connecting to chat. Please try again in a moment.');
        return false;
      }
      // Don't let the socket queue it: it would be flushed before the
      // automatic re-join, and the server would not link it to this visitor.
      if (socket.readyState !== WebSocket.OPEN) {
        upsert({ ...message, status: 'failed' });
        setErrorMessage('Connection lost. Reconnecting...');
        return false;
      }

      if (profile && Object.keys(profile).length) {
        send({
          type: 'session:update',
          client_id: clientIdRef.current,
          session_id: currentSession,
          data: profile,
          silent: true,
        });
        setSelectedSession((prev) => (prev ? { ...prev, ...profile } : prev));
      }

      upsert({ ...message, status: 'sent' });
      send({
        type: 'message:new',
        session_id: currentSession,
        client_id: clientIdRef.current,
        message: { ...message, status: 'sent' },
      });
      return true;
    },
    [send, socket]
  );

  const loadSession = useCallback(
    (newSessionId: string | null) => {
      // Already joined (or joining): nothing to do. Messages that arrived
      // while the window was closed are already in state.
      if (newSessionId && joinedSessionRef.current === newSessionId) return;
      if (!newSessionId && joinedSessionRef.current === 'pending') return;

      joinedSessionRef.current = 'pending';
      setIsJoining(true);
      send({
        type: newSessionId ? 'session:join' : 'session:new',
        session_id: newSessionId,
        client_id: clientIdRef.current,
      });
      if (newSessionId) setSessionId(newSessionId);
    },
    [send]
  );

  // The server answers with `session:joined`, which sets the welcome message.
  const startNewChat = useCallback(() => {
    const joined = joinedSessionRef.current;
    newChatFallbackRef.current =
      joined && joined !== 'pending'
        ? {
            joined,
            messages: messagesRef.current,
            session: selectedSessionRef.current,
          }
        : null;
    joinedSessionRef.current = 'pending';
    setIsJoining(true);
    setMessages([]);
    setSelectedSession(null);
    setErrorMessage(null);
    send({ type: 'session:new', client_id: clientIdRef.current });
  }, [send]);

  const endCurrentChat = useCallback(() => {
    if (!sessionIdRef.current) return;
    send({
      type: 'session:state',
      session_id: sessionIdRef.current,
      client_id: clientIdRef.current,
      state: 'resolved',
    });
    setSelectedSession((prev) => (prev ? { ...prev, state: 'resolved' } : prev));
  }, [send]);

  const getRecentChats = useCallback(() => {
    if (!clientIdRef.current) return;
    send({ type: 'session:list', client_id: clientIdRef.current });
  }, [send]);

  const updateProfile = useCallback(
    (data: CustomerProfile) => {
      if (clientIdRef.current && sessionIdRef.current) {
        send({
          type: 'session:update',
          client_id: clientIdRef.current,
          session_id: sessionIdRef.current,
          data,
        });
      }
      setSelectedSession((prev) => (prev ? { ...prev, ...data } : prev));
    },
    [send]
  );

  // Thumbs up / down on a reply; the same rating again clears it.
  const rateMessage = useCallback(
    (messageId: string, rating: FeedbackRating) => {
      const target = messagesRef.current.find((m) => m.id === messageId);
      if (!target) return;
      const next: FeedbackRating | null =
        target.meta?.feedback === rating ? null : rating;
      setMessages((prev) =>
        prev.map((m) => {
          if (m.id !== messageId) return m;
          const meta = { ...(m.meta ?? {}) };
          if (next) meta.feedback = next;
          else delete meta.feedback;
          return { ...m, meta };
        })
      );
      if (!sessionIdRef.current || !clientIdRef.current) return;
      send({
        type: 'message:feedback',
        session_id: sessionIdRef.current,
        client_id: clientIdRef.current,
        message_id: messageId,
        rating: next,
      });
    },
    [send]
  );

  // Lets the team see the visitor typing; at most one event every few seconds.
  const lastTypingSentRef = useRef(0);
  const sendTyping = useCallback(() => {
    const now = Date.now();
    if (now - lastTypingSentRef.current < TYPING_THROTTLE_MS) return;
    if (!sessionIdRef.current || joinedSessionRef.current !== sessionIdRef.current) return;
    if (socket.readyState !== WebSocket.OPEN) return;
    lastTypingSentRef.current = now;
    send({
      type: 'message:typing',
      session_id: sessionIdRef.current,
      client_id: clientIdRef.current,
    });
  }, [send, socket]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      setLocalStorage(keys.sound, prev ? 'off' : 'on');
      return !prev;
    });
  }, [keys.sound]);

  // Contact details the chatbot asks for that this visitor hasn't given.
  // None until the session is joined: a returning visitor's saved details
  // arrive with it, so the form doesn't flash up and vanish.
  const missingFields: ProfileField[] = selectedSession
    ? (config.fields || []).filter((field) => !selectedSession[field])
    : [];

  return {
    messages,
    sendMessage,
    startNewChat,
    endCurrentChat,
    getRecentChats,
    updateProfile,
    rateMessage,
    sendTyping,
    loadSession,
    missingFields,
    isJoining,
    soundEnabled,
    toggleSound,
    unreadPreview,
    sessions,
    selectedSession,
    isConnected,
    errorMessage,
    setErrorMessage,
    chatState,
    isLoading,
    config,
    sessionId,
    clientId,
    unreadCount,
  };
}
