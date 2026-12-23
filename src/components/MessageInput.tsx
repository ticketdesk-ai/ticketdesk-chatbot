import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUp, CheckCircle2, Loader2, Paperclip, Plus, Smile } from 'lucide-react';
import { EmojiPicker } from './EmojiPicker';
import { AudioRecorder } from './AudioRecorder';
import { ProfileFields } from './ProfileFields';
import type {
  ChatBotConfig,
  CustomerProfile,
  Message,
  ProfileField,
} from '../types/widget';
import { MAX_UPLOAD_BYTES, UPLOAD_URL } from '../lib/config';
import { useDismiss } from '../hooks/useDismiss';
import { readableTextColor, validateField } from '../utils/helper';

interface MessageInputProps {
  chatbotId: string;
  sessionId: string | null;
  config: ChatBotConfig;
  onSendMessage: (message: Message, profile?: CustomerProfile) => boolean;
  onTyping: () => void;
  onError: (value: string) => void;
  /** Contact details to collect with the first message (pre-chat form) */
  missingFields: ProfileField[];
  /** The chat was ended: show "start a new chat" instead of the composer */
  ended: boolean;
  isJoining: boolean;
  onStartNewChat: () => void;
  /** Text to put in the composer, e.g. a suggestion picked before the form was filled */
  prefill?: { text: string; nonce: number } | null;
}

const ACCEPTED_FILES =
  'image/*,audio/*,.pdf,.doc,.docx,.txt,.xls,.xlsx,.csv,.tsv,.xlsm';
const MAX_TEXTAREA_PX = 120;

const messageTypeFor = (mime: string): Message['type'] =>
  mime.startsWith('audio/') ? 'audio' : mime.startsWith('image/') ? 'image' : 'file';

export function MessageInput({
  chatbotId,
  sessionId,
  config,
  onSendMessage,
  onTyping,
  onError,
  missingFields,
  ended,
  isJoining,
  onStartNewChat,
  prefill,
}: MessageInputProps) {
  const [input, setInput] = useState('');
  const [profile, setProfile] = useState<CustomerProfile>({});
  const [profileErrors, setProfileErrors] = useState<
    Partial<Record<ProfileField, string | null>>
  >({});
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textInputRef = useRef<HTMLTextAreaElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const emojiRef = useRef<HTMLDivElement>(null);
  const closeEmoji = useCallback(() => setShowEmojiPicker(false), []);
  useDismiss(emojiRef, showEmojiPicker, closeEmoji);

  const needsDetails = missingFields.length > 0;
  const domain = typeof window !== 'undefined' ? window.location.hostname : '';
  const buttonText = readableTextColor(config.color);

  // Grow with the text, up to a few lines
  useLayoutEffect(() => {
    const el = textInputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, MAX_TEXTAREA_PX)}px`;
  }, [input]);

  useEffect(() => {
    if (!prefill?.text) return;
    setInput(prefill.text);
    // Point at the first empty contact field, else the message
    const firstEmpty = missingFields.find((f) => !profile[f]?.trim());
    const target = firstEmpty
      ? formRef.current?.querySelector<HTMLInputElement>(`input[name="${firstEmpty}"]`)
      : textInputRef.current;
    target?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefill?.nonce]);

  const validateProfile = (): CustomerProfile | null => {
    const errors: Partial<Record<ProfileField, string | null>> = {};
    const data: CustomerProfile = {};
    for (const field of missingFields) {
      const error = validateField(field, profile[field]);
      errors[field] = error;
      if (!error) data[field] = profile[field]!.trim();
    }
    setProfileErrors(errors);
    const firstInvalid = missingFields.find((f) => errors[f]);
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLInputElement>(`input[name="${firstInvalid}"]`)
        ?.focus();
      return null;
    }
    return data;
  };

  const submit = () => {
    const content = input.trim();
    if (!content || isUploading) return;
    let details: CustomerProfile | undefined;
    if (needsDetails) {
      const valid = validateProfile();
      if (!valid) return;
      details = valid;
    }
    const sent = onSendMessage(
      {
        from: 'user',
        content,
        type: 'text',
        timestamp: Date.now(),
        status: 'sent',
      },
      details
    );
    // A failed message stays in the chat with "Retry"; contact details are
    // kept so the next send includes them.
    setInput('');
    if (sent) {
      setProfile({});
      setProfileErrors({});
    }
    textInputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submit();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  };

  const onEmojiSelect = (emoji: string) => {
    setInput((prev) => prev + emoji);
    textInputRef.current?.focus();
  };

  const uploadFile = async (file: File) => {
    const params = new URLSearchParams({
      session_id: sessionId ?? '',
      chatbot_id: chatbotId,
    });
    const formData = new FormData();
    formData.append('file', file);
    const response = await fetch(`${UPLOAD_URL}?${params}`, {
      method: 'POST',
      body: formData,
    });
    const json = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(json.message || `Upload failed (${response.status})`);
    }
    return json as Message['file'];
  };

  const handleFileUpload = async (file: File) => {
    if (!sessionId) {
      onError('Chat is still connecting. Please try again in a moment.');
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      onError(
        `"${file.name}" is too large. Files must be under ${MAX_UPLOAD_BYTES / 1024 / 1024} MB.`
      );
      return;
    }

    setIsUploading(true);
    try {
      const uploaded = await uploadFile(file);
      onSendMessage({
        from: 'user',
        content: file.name,
        type: messageTypeFor(file.type),
        timestamp: Date.now(),
        status: 'sent',
        file: uploaded,
      });
    } catch (error) {
      onError(
        `File upload failed: ${error instanceof Error ? error.message : String(error)}`
      );
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileUpload(file);
  };

  // Pasting a screenshot or file uploads it; pasting text works as usual.
  const handlePaste = (e: React.ClipboardEvent) => {
    const fileItem = Array.from(e.clipboardData?.items ?? []).find(
      (item) => item.kind === 'file'
    );
    const file = fileItem?.getAsFile();
    if (file) {
      e.preventDefault();
      handleFileUpload(file);
    }
  };

  const poweredBy = (
    <a
      href={`https://ticketdesk.ai/?utm_source=chat-widget&utm_medium=${encodeURIComponent(domain)}&utm_campaign=powered-by`}
      target="_blank"
      rel="noopener noreferrer"
      className="block text-center text-[11px] text-gray-400 hover:text-gray-600 transition-colors"
    >
      Powered by <span className="font-semibold">Ticketdesk AI</span>
    </a>
  );

  if (ended) {
    return (
      <div className="border-t border-gray-100 bg-white px-4 pt-4 pb-2 rounded-b-[inherit]">
        <div className="flex flex-col items-center text-center gap-2 pb-3 animate-fade-in">
          <span className="flex items-center gap-1.5 text-sm font-medium text-gray-800">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            This chat has ended
          </span>
          <p className="text-xs text-gray-500">
            Need more help? Start a new chat and we'll pick it up from there.
          </p>
          <button
            type="button"
            onClick={onStartNewChat}
            disabled={isJoining}
            className="mt-1 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium shadow-sm transition-opacity hover:opacity-90 disabled:opacity-60"
            style={{ backgroundColor: config.color, color: buttonText }}
          >
            {isJoining ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
            Start a new chat
          </button>
        </div>
        {poweredBy}
      </div>
    );
  }

  const canSend = !!input.trim() && !isUploading;

  return (
    <div className="border-t border-gray-100 bg-white px-3 pt-3 pb-2 rounded-b-[inherit]">
      <form
        onSubmit={handleSubmit}
        // Contact fields are checked by validateField, with inline messages
        noValidate
        className="relative rounded-2xl border border-gray-200 bg-white transition-shadow focus-within:border-transparent focus-within:ring-2"
        style={{ '--tw-ring-color': `${config.color}66` } as React.CSSProperties}
      >
        {needsDetails && (
          <div ref={formRef} className="animate-fade-in">
            <ProfileFields
              fields={missingFields}
              values={profile}
              errors={profileErrors}
              onChange={(field, value) => {
                setProfile((prev) => ({ ...prev, [field]: value }));
                if (profileErrors[field]) {
                  setProfileErrors((prev) => ({ ...prev, [field]: null }));
                }
              }}
              onSubmit={() => textInputRef.current?.focus()}
            />
          </div>
        )}
        <textarea
          ref={textInputRef}
          rows={1}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            if (e.target.value.trim()) onTyping();
          }}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          placeholder={needsDetails ? 'How can we help?' : 'Message...'}
          aria-label="Message"
          maxLength={4000}
          disabled={isUploading}
          className="block w-full resize-none bg-transparent px-3.5 pt-3 pb-1 text-sm leading-5 text-gray-900 placeholder:text-gray-400 focus:outline-none disabled:cursor-not-allowed"
        />
        <div className="flex items-center justify-between gap-2 px-1.5 pb-1.5">
          <div className="relative flex items-center" ref={emojiRef}>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-50"
              aria-label="Attach a file"
              title="Attach a file"
            >
              <Paperclip className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Insert emoji"
              aria-expanded={showEmojiPicker}
              title="Insert emoji"
            >
              <Smile className="h-4 w-4" />
            </button>
            <AudioRecorder onAudioRecorded={handleFileUpload} config={config} />

            {showEmojiPicker && (
              <EmojiPicker onEmojiSelect={onEmojiSelect} onClose={closeEmoji} />
            )}
            {isUploading && (
              <span
                className="ml-1 inline-flex items-center gap-1 text-xs text-gray-500"
                aria-live="polite"
              >
                <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading...
              </span>
            )}
          </div>

          <button
            type="submit"
            aria-label="Send message"
            title="Send (Enter)"
            style={
              canSend
                ? { backgroundColor: config.color, color: buttonText }
                : undefined
            }
            className={`flex items-center justify-center w-8 h-8 rounded-full transition-all ${
              canSend ? 'shadow-sm hover:opacity-90' : 'bg-gray-100 text-gray-400'
            }`}
            disabled={!canSend}
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept={ACCEPTED_FILES}
        />
      </form>

      <div className="pt-2">{poweredBy}</div>
    </div>
  );
}
