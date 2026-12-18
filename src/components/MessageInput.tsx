import React, { useCallback, useRef, useState } from 'react';
import { Paperclip, Send, Smile } from 'lucide-react';
import { EmojiPicker } from './EmojiPicker';
import { AudioRecorder } from './AudioRecorder';
import type { ChatBotConfig, Message } from '../types/widget';
import { MAX_UPLOAD_BYTES, UPLOAD_URL } from '../lib/config';
import { useDismiss } from '../hooks/useDismiss';

interface MessageInputProps {
  chatbotId: string;
  sessionId: string | null;
  config: ChatBotConfig;
  onSendMessage: (message: Message) => void;
  onError: (value: string) => void;
}

const ACCEPTED_FILES =
  'image/*,audio/*,.pdf,.doc,.docx,.txt,.xls,.xlsx,.csv,.tsv,.xlsm';

const messageTypeFor = (mime: string): Message['type'] =>
  mime.startsWith('audio/') ? 'audio' : mime.startsWith('image/') ? 'image' : 'file';

export function MessageInput({
  chatbotId,
  sessionId,
  config,
  onSendMessage,
  onError,
}: MessageInputProps) {
  const [input, setInput] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textInputRef = useRef<HTMLInputElement>(null);
  const emojiRef = useRef<HTMLDivElement>(null);
  const closeEmoji = useCallback(() => setShowEmojiPicker(false), []);
  useDismiss(emojiRef, showEmojiPicker, closeEmoji);

  const domain = typeof window !== 'undefined' ? window.location.hostname : '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const content = input.trim();
    if (!content) return;
    onSendMessage({
      from: 'user',
      content,
      type: 'text',
      timestamp: Date.now(),
      status: 'sent',
    });
    setInput('');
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

  return (
    <div className="border-t bg-white rounded-b-lg">
      <form onSubmit={handleSubmit} className="p-4 pb-2 relative">
        <div className="flex items-center gap-2">
          <input
            ref={textInputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Send a message..."
            aria-label="Message"
            maxLength={5000}
            className="flex-1 min-w-0 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-opacity-50"
            style={{ '--tw-ring-color': config.color } as React.CSSProperties}
            onPaste={handlePaste}
            disabled={isUploading}
          />
          <button
            type="submit"
            aria-label="Send message"
            style={{ backgroundColor: config.color }}
            className="p-3 text-white rounded-full hover:opacity-90 transition-opacity disabled:opacity-50"
            disabled={!input.trim() || isUploading}
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </form>

      <div className="px-4 pb-1 flex items-center justify-between gap-2 relative">
        <div className="flex items-center gap-1" ref={emojiRef}>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="p-2 text-gray-500 hover:text-gray-700 transition-colors disabled:opacity-50"
            aria-label="Attach a file"
            title="Attach a file"
          >
            <Paperclip className="h-5 w-5" />
          </button>
          <AudioRecorder onAudioRecorded={handleFileUpload} config={config} />
          <button
            type="button"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="p-2 text-gray-500 hover:text-gray-700 transition-colors rounded-full"
            aria-label="Insert emoji"
            aria-expanded={showEmojiPicker}
            title="Insert emoji"
          >
            <Smile className="h-4 w-4" />
          </button>

          {showEmojiPicker && (
            <EmojiPicker onEmojiSelect={onEmojiSelect} onClose={closeEmoji} />
          )}
          {isUploading && (
            <span className="text-sm text-gray-700" aria-live="polite">
              Uploading...
            </span>
          )}
        </div>

        <div className="flex-1 flex justify-end">
          <a
            href={`https://ticketdesk.ai/?utm_source=chat-widget&utm_medium=${encodeURIComponent(domain)}&utm_campaign=powered-by`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-500"
          >
            Powered by{' '}
            <span className="font-semibold text-gray-700 hover:text-gray-800 transition-colors">
              Ticketdesk AI
            </span>
          </a>
        </div>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept={ACCEPTED_FILES}
        />
      </div>
    </div>
  );
}
