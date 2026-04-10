/**
 * Memory Chat Interface — Next.js Page Component
 *
 * Provides a web-based chat UI for interacting with the vault's
 * cognitive memory system. Supports slash commands and natural
 * language queries.
 *
 * This is a scaffold — wire up to the API route in your Next.js app.
 */

"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  agent?: string;
  memoryRefs?: string[];
  status?: "sending" | "complete" | "error";
}

interface AgentStatusDisplay {
  name: string;
  status: "idle" | "running" | "completed" | "error";
  task?: string;
}

export default function MemoryChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "system",
      content: `Welcome to the Venture Vault Memory System.

Available commands:
• /memory-build — Start building your venture's memory interactively
• /memory-research [topic] — Research a topic and store findings
• /memory-recall [question] — Search memory for answers
• /memory-ingest [integration] — Pull data from external platforms
• /memory-consolidate — Run memory consolidation cycle
• /memory-status — View system status

Or just chat naturally — I'll detect your intent and route to the right agent.`,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [agents, setAgents] = useState<AgentStatusDisplay[]>([
    { name: "research-agent", status: "idle" },
    { name: "ingest-agent", status: "idle" },
    { name: "consolidation-agent", status: "idle" },
    { name: "recall-agent", status: "idle" },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: input,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          history: messages.filter((m) => m.role !== "system"),
        }),
      });

      const data = await response.json();

      const assistantMessage: Message = {
        id: `msg-${Date.now()}-response`,
        role: "assistant",
        content: data.response,
        timestamp: new Date().toISOString(),
        agent: data.agentStatus?.name,
        memoryRefs: data.memoryRefs,
        status: "complete",
      };

      setMessages((prev) => [...prev, assistantMessage]);

      if (data.agentStatus) {
        setAgents((prev) =>
          prev.map((a) =>
            a.name === data.agentStatus.name
              ? { ...a, status: data.agentStatus.status, task: data.agentStatus.task }
              : a
          )
        );
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}-error`,
          role: "assistant",
          content: "Something went wrong. Please try again.",
          timestamp: new Date().toISOString(),
          status: "error",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100">
      {/* Sidebar — Agent Status */}
      <div className="w-64 bg-gray-900 border-r border-gray-800 p-4">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          Memory Agents
        </h2>
        {agents.map((agent) => (
          <div key={agent.name} className="mb-3 p-2 rounded bg-gray-800">
            <div className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  agent.status === "running"
                    ? "bg-blue-400 animate-pulse"
                    : agent.status === "completed"
                      ? "bg-green-400"
                      : agent.status === "error"
                        ? "bg-red-400"
                        : "bg-gray-600"
                }`}
              />
              <span className="text-sm font-medium">{agent.name}</span>
            </div>
            {agent.task && (
              <p className="text-xs text-gray-500 mt-1 truncate">{agent.task}</p>
            )}
          </div>
        ))}

        <div className="mt-8">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
            Quick Commands
          </h2>
          {[
            "/memory-status",
            "/memory-build",
            "/memory-research",
            "/memory-consolidate",
          ].map((cmd) => (
            <button
              key={cmd}
              onClick={() => setInput(cmd + " ")}
              className="block w-full text-left text-sm text-gray-400 hover:text-white py-1 px-2 rounded hover:bg-gray-800 transition"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <header className="border-b border-gray-800 p-4">
          <h1 className="text-lg font-semibold">Venture Vault — Cognitive Memory</h1>
          <p className="text-sm text-gray-500">
            5-layer memory system with research, analytics, and CRM integrations
          </p>
        </header>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-2xl rounded-lg p-3 ${
                  msg.role === "user"
                    ? "bg-blue-600"
                    : msg.role === "system"
                      ? "bg-gray-800 border border-gray-700"
                      : "bg-gray-800"
                }`}
              >
                {msg.agent && (
                  <span className="text-xs text-blue-400 block mb-1">{msg.agent}</span>
                )}
                <div className="text-sm whitespace-pre-wrap">{msg.content}</div>
                {msg.memoryRefs && msg.memoryRefs.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-gray-700">
                    <span className="text-xs text-gray-500">Memory refs:</span>
                    {msg.memoryRefs.map((ref) => (
                      <span key={ref} className="text-xs text-blue-400 block truncate">
                        {ref}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-800 rounded-lg p-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-100" />
                  <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-200" />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="border-t border-gray-800 p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask a question, run a command, or start building memory..."
              className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
              disabled={isLoading}
            />
            <button
              onClick={sendMessage}
              disabled={isLoading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
