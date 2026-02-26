"use client";

import { useState, useRef, useEffect } from "react";
import { format } from "date-fns";
import { PaperAirplaneIcon } from "@heroicons/react/24/solid";

interface Message {
  id: string;
  text: string;
  sender: "me" | "other";
  timestamp: number;
}

const DUMMY_MESSAGES: Message[] = Array.from({ length: 50 }).map((_, i) => ({
  id: `msg-${i}`,
  text:
    i % 3 === 0
      ? `Hello! This is message ${i + 1}`
      : `Here is another message for testing. This is message ${i + 1}`,
  sender: i % 2 === 0 ? "me" : "other",
  timestamp: Date.now() - (50 - i) * 60000,
}));

export default function ChatC() {
  const [messages, setMessages] = useState<Message[]>(DUMMY_MESSAGES);
  const [inputValue, setInputValue] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      text: inputValue,
      sender: "me",
      timestamp: Date.now(),
    };

    setMessages([newMessage, ...messages]); // Add to beginning because we reversed mapping logic
    setInputValue("");
  };

  return (
    <div className="flex flex-col h-screen bg-[#EFEAE2]">
      {/* Header */}
      <header className="flex items-center px-4 py-3 bg-[#f0f2f5] shadow-sm z-10 sticky top-0">
        <div className="w-10 h-10 bg-gray-300 rounded-full mr-3 flex-shrink-0 flex items-center justify-center overflow-hidden">
          <span className="text-gray-600 font-semibold">User</span>
        </div>
        <div className="flex-1">
          <h1 className="text-lg font-semibold text-gray-800 leading-tight">
            Chat Group
          </h1>
          <p className="text-sm text-gray-500">Online</p>
        </div>
      </header>

      {/* Chat Messages Area */}
      {/* CRITICAL: flex-col-reverse for zero-flicker bottom scroll */}
      <main className="flex-1 overflow-y-auto px-4 py-4 flex flex-col-reverse">
        {/* We reverse the array so the newest messages appear at the DOM top (visually bottom due to col-reverse) */}
        <div className="flex flex-col gap-2 w-full max-w-4xl mx-auto">
          {messages
            .slice()
            .reverse()
            .map((msg, index, arr) => {
              const isMe = msg.sender === "me";
              const showTail =
                index === 0 || arr[index - 1].sender !== msg.sender;

              return (
                <div
                  key={msg.id}
                  className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`relative max-w-[85%] sm:max-w-[70%] px-3 py-2 text-[15px] shadow-sm
                      ${
                        isMe
                          ? "bg-[#d9fdd3] text-gray-800 rounded-lg rounded-tr-none"
                          : "bg-white text-gray-800 rounded-lg rounded-tl-none"
                      }
                      ${!showTail && isMe ? "rounded-tr-lg mt-0.5" : ""}
                      ${!showTail && !isMe ? "rounded-tl-lg mt-0.5" : ""}
                    `}
                  >
                    {/* Optional tail shape */}
                    {showTail && (
                      <div
                        className={`absolute top-0 w-3 h-3 ${
                          isMe
                            ? "-right-2 bg-[#d9fdd3] clip-tail-right"
                            : "-left-2 bg-white clip-tail-left"
                        }`}
                      />
                    )}
                    <span className="break-words">{msg.text}</span>
                    <span className="text-[11px] text-gray-500 float-right mt-2 ml-2 leading-none">
                      {format(new Date(msg.timestamp), "HH:mm")}
                    </span>
                  </div>
                </div>
              );
            })}
        </div>
      </main>

      {/* Input Area */}
      <footer className="bg-[#f0f2f5] p-3 flex-shrink-0">
        <form
          onSubmit={handleSendMessage}
          className="flex items-end gap-2 max-w-4xl mx-auto h-full w-full"
        >
          <div className="flex-1 bg-white rounded-lg px-4 py-2 shadow-sm min-h-[44px] flex items-center focus-within:ring-1 focus-within:ring-gray-300 transition-shadow">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type a message"
              className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
              autoComplete="off"
            />
          </div>
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="w-11 h-11 flex-shrink-0 flex items-center justify-center bg-[#00a884] text-white rounded-full hover:bg-[#008f6f] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <PaperAirplaneIcon className="w-5 h-5 -ml-0.5" />
          </button>
        </form>
      </footer>
    </div>
  );
}
