'use client';

import { useState, useRef, useEffect } from 'react';
import { useChat } from '@ai-sdk/react';
import {
  DefaultChatTransport,
  lastAssistantMessageIsCompleteWithToolCalls,
} from 'ai';
import { Send, Bot, User, Square, RotateCcw, BellPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UpiCard } from '@/components/assistant/upi-card';
import { addReminder, getReminders } from '@/hooks/use-reminders';
import { isValidUpiId } from '@/lib/upi';
import type { SahayakUIMessage } from '@/lib/chat-tools';

const SUGGESTIONS = [
  'रमेश को ramesh@upi पर 500 रुपये भेजने का लिंक बनाओ',
  'याद दिलाना कि कल बिजली का बिल भरना है',
  'मेरे सारे रिमाइंडर दिखाओ',
];

export function ChatPanel() {
  const { messages, sendMessage, status, stop, error, regenerate, addToolOutput } =
    useChat<SahayakUIMessage>({
      transport: new DefaultChatTransport({ api: '/api/chat' }),
      sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls,
      async onToolCall({ toolCall }) {
        if (toolCall.dynamic) return;

        if (toolCall.toolName === 'upiLinkBanao') {
          const { upiId } = toolCall.input;
          if (!isValidUpiId(upiId)) {
            addToolOutput({
              tool: 'upiLinkBanao',
              toolCallId: toolCall.toolCallId,
              state: 'output-error',
              errorText: 'यह UPI ID मान्य नहीं है। सही UPI ID पूछें।',
            });
            return;
          }
          addToolOutput({
            tool: 'upiLinkBanao',
            toolCallId: toolCall.toolCallId,
            output: 'UPI लिंक और QR कोड बनाकर उपयोगकर्ता को दिखा दिया गया है।',
          });
        }

        if (toolCall.toolName === 'reminderJodo') {
          const { title, dueDate } = toolCall.input;
          addReminder(title, dueDate);
          addToolOutput({
            tool: 'reminderJodo',
            toolCallId: toolCall.toolCallId,
            output: `रिमाइंडर जोड़ दिया गया: "${title}"${dueDate ? ` (${dueDate})` : ''}`,
          });
        }

        if (toolCall.toolName === 'remindersDikhao') {
          const reminders = getReminders();
          addToolOutput({
            tool: 'remindersDikhao',
            toolCallId: toolCall.toolCallId,
            output:
              reminders.length === 0
                ? 'कोई रिमाइंडर नहीं है।'
                : reminders
                    .map(
                      (r) =>
                        `- ${r.title}${r.dueDate ? ` (${r.dueDate})` : ''} [${r.done ? 'पूरा हुआ' : 'बाकी'}]`,
                    )
                    .join('\n'),
          });
        }
      },
    });

  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const isBusy = status === 'submitted' || status === 'streaming';

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const submit = () => {
    if (input.trim() && status === 'ready') {
      sendMessage({ text: input });
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto flex flex-col gap-4 p-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center gap-4 mt-8 text-center">
            <Bot className="w-10 h-10 text-primary" aria-hidden="true" />
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs text-pretty">
              नमस्ते! मैं आपका सहायक हूँ। मुझसे बात करें, रिमाइंडर जोड़ें, या
              UPI पेमेंट लिंक बनवाएँ।
            </p>
            <div className="flex flex-col gap-2 w-full max-w-sm">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage({ text: s })}
                  className="text-sm text-left rounded-lg border border-border bg-secondary px-3 py-2 text-secondary-foreground hover:border-primary/50 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-2 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.role === 'assistant' ? (
              <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center shrink-0 mt-1">
                <Bot className="w-4 h-4 text-primary" aria-hidden="true" />
              </div>
            ) : null}

            <div
              className={`flex flex-col gap-2 max-w-[85%] ${message.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              {message.parts.map((part, index) => {
                switch (part.type) {
                  case 'text':
                    return part.text ? (
                      <div
                        key={index}
                        className={`rounded-xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap ${
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary text-secondary-foreground'
                        }`}
                      >
                        {part.text}
                      </div>
                    ) : null;

                  case 'tool-upiLinkBanao': {
                    switch (part.state) {
                      case 'input-streaming':
                      case 'input-available':
                        return (
                          <div
                            key={part.toolCallId}
                            className="text-xs text-muted-foreground"
                          >
                            UPI लिंक बना रहा हूँ...
                          </div>
                        );
                      case 'output-available':
                        return (
                          <UpiCard key={part.toolCallId} {...part.input} />
                        );
                      case 'output-error':
                        return (
                          <div
                            key={part.toolCallId}
                            className="text-xs text-destructive"
                          >
                            {part.errorText}
                          </div>
                        );
                      default:
                        return null;
                    }
                  }

                  case 'tool-reminderJodo': {
                    if (part.state === 'output-available') {
                      return (
                        <div
                          key={part.toolCallId}
                          className="flex items-center gap-2 rounded-lg border border-primary/30 bg-card px-3 py-2 text-sm text-foreground"
                        >
                          <BellPlus
                            className="w-4 h-4 text-primary shrink-0"
                            aria-hidden="true"
                          />
                          <span>{part.output as string}</span>
                        </div>
                      );
                    }
                    return (
                      <div
                        key={part.toolCallId}
                        className="text-xs text-muted-foreground"
                      >
                        रिमाइंडर जोड़ रहा हूँ...
                      </div>
                    );
                  }

                  case 'tool-remindersDikhao':
                    return null;

                  default:
                    return null;
                }
              })}
            </div>

            {message.role === 'user' ? (
              <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-1">
                <User
                  className="w-4 h-4 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
            ) : null}
          </div>
        ))}

        {status === 'submitted' ? (
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Bot className="w-4 h-4 text-primary animate-pulse" aria-hidden="true" />
            सोच रहा हूँ...
          </div>
        ) : null}

        {error ? (
          <div className="flex items-center gap-3 rounded-lg border border-destructive/40 bg-card px-3 py-2 text-sm text-destructive">
            कुछ गड़बड़ हो गई।
            <Button
              variant="outline"
              size="sm"
              onClick={() => regenerate()}
              className="h-7"
            >
              <RotateCcw className="w-3 h-3 mr-1" aria-hidden="true" />
              फिर कोशिश करें
            </Button>
          </div>
        ) : null}

        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="flex gap-2 border-t border-border p-3"
      >
        <label htmlFor="chat-input" className="sr-only">
          संदेश लिखें
        </label>
        <Input
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === 'Enter' &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing &&
              e.keyCode !== 229
            ) {
              e.preventDefault();
              submit();
            }
          }}
          placeholder="कुछ भी पूछें..."
          className="flex-1"
        />
        {isBusy ? (
          <Button type="button" variant="outline" onClick={() => stop()}>
            <Square className="w-4 h-4" aria-hidden="true" />
            <span className="sr-only">रोकें</span>
          </Button>
        ) : (
          <Button type="submit" disabled={!input.trim() || status !== 'ready'}>
            <Send className="w-4 h-4" aria-hidden="true" />
            <span className="sr-only">भेजें</span>
          </Button>
        )}
      </form>
    </div>
  );
}
