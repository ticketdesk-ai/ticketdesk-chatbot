export interface Suggestion {
  label: string;
  message?: string | null;
}

export type WidgetPosition =
  | 'bottom-right'
  | 'bottom-left'
  | 'top-right'
  | 'top-left';

export type ProfileField = 'name' | 'email' | 'phone';

// Sent by the API in `session:connected` (chatbot.config + name).
export interface ChatBotConfig {
  name: string;
  color?: string;
  shape?: 'square' | 'round';
  icon?: string;
  welcome_message?: string;
  fields?: ProfileField[];
  position?: WidgetPosition;
  suggestions?: Suggestion[];
  ai?: {
    is_enabled?: boolean;
    reply_mode?: 'always' | 'operator_offline' | 'fallback';
  };
}

// Who wrote a message: the visitor, a person on the team, or the AI agent.
// 'agent' is the widget's own welcome message. No `from` is a system note
// (e.g. "Email updated").
export type MessageFrom = 'operator' | 'user' | 'ai' | 'agent';

export type FeedbackRating = 'like' | 'dislike';

export interface Message {
  id?: string;
  from?: MessageFrom;
  content: string;
  type: 'text' | 'image' | 'file' | 'form' | 'audio';
  timestamp: number;
  status?: 'sent' | 'read' | 'failed';
  file?: {
    url?: string;
    name?: string;
    type?: string;
  };
  /** author_name / author_avatar (team replies), feedback (visitor rating) */
  meta?: Record<string, string>;
  /** Where the message was written: in a chat, or as an email reply */
  channel?: 'chat' | 'email';
  fields?: ProfileField[];
}

export interface ChatSession {
  session_id: string;
  state: 'open' | 'unresolved' | 'resolved' | 'pending' | 'priority' | 'archived' | 'spam';
  created_at: number;
  updated_at: number;
  last_message?: string;
  last_message_at?: number;
  last_message_from?: string;
  name?: string;
  email?: string;
  phone?: string;
}

export type CustomerProfile = Partial<Record<ProfileField, string>>;

export interface ChatOperator {
  user_id: string;
  name: string;
  avatar?: string;
}

export interface ChatState {
  lastActive?: number;
  isTyping: boolean;
  operators: ChatOperator[];
}
