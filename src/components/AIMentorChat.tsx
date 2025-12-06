"use client";

import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSupabase } from "@/context/AuthContext";
import { toast } from "sonner";
import Markdown from "react-markdown";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Loader2,
    Send,
    User,
    Bot,
    MessageSquare,
    Plus,
    History,
} from "lucide-react";

// Type definitions for a single message in our chat
interface Message {
    id: string;
    text: string;
    isUserMessage: boolean;
}

interface ChatSession {
    id: string;
    title: string;
    createdAt: string;
    messages: Message[];
}

type Language = "en" | "am" | "om";

const translations = {
    en: {
        chatTitle: "AI Mentor Chat",
        newChat: "New Chat",
        chatHistory: "Chat History",
        welcome: "Welcome! Ask any question about learning and career paths.",
        askQuestion: "Ask your question here...",
        selectLanguage: "Select Language",
    },
    am: {
        chatTitle: "AI ምክር ቻት",
        newChat: "አዲስ ቻት",
        chatHistory: "የቻት ታሪክ",
        welcome: "እንኳን ደህና መጡ! ስለ ትምህርት እና ሥራ መንገድ ማንኛውንም ጥያቄ ያስቀምጡ።",
        askQuestion: "ጥያቄዎን እዚህ ያስቀምጡ...",
        selectLanguage: "ቋንቋ ይምረጡ",
    },
    om: {
        chatTitle: "AI Qajeelfama Chat",
        newChat: "Chat Haaraa",
        chatHistory: "Seenaa Chat",
        welcome:
            "Baga nagaan dhuftan! Barnootaafi karaa hojii irratti gaaffii kamiyyuu gaafadhaa.",
        askQuestion: "Gaaffii keessan asitti barreessaa...",
        selectLanguage: "Afaan Filadhu",
    },
};

export default function AIMentorChat() {
    const { supabase } = useSupabase();
    const queryClient = useQueryClient();
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    const [currentSessionId, setCurrentSessionId] = useState<string | null>(
        null
    );
    const [showHistory, setShowHistory] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState<Language>("en");
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const t = (key: string) =>
        translations[selectedLanguage][
            key as keyof (typeof translations)["en"]
        ] || key;

    // Query for chat sessions
    const { data: chatSessions, isLoading: sessionsLoading } = useQuery({
        queryKey: ["mentor-chats"],
        queryFn: async () => {
            const {
                data: { session },
            } = await supabase.auth.getSession();
            if (!session) throw new Error("Not authenticated.");

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/mentor-chats`,
                {
                    headers: {
                        Authorization: `Bearer ${session.access_token}`,
                    },
                }
            );

            if (!response.ok) throw new Error("Failed to load chat sessions.");
            return response.json() as Promise<ChatSession[]>;
        },
    });

    // Mutation for saving chat session
    const saveChatMutation = useMutation({
        mutationFn: async () => {
            if (messages.length === 0) return;
            const {
                data: { session },
            } = await supabase.auth.getSession();
            if (!session) throw new Error("Not authenticated.");

            const title = messages[0]?.text.slice(0, 50) || "New Chat";
            const body = {
                sessionId: currentSessionId,
                title,
                messages: JSON.stringify(messages),
            };

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/mentor-chats`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${session.access_token}`,
                    },
                    body: JSON.stringify(body),
                }
            );

            if (!response.ok) throw new Error("Failed to save chat.");
            const data = await response.json();
            if (!currentSessionId) {
                setCurrentSessionId(data.sessionId);
            }
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["mentor-chats"] });
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
    });

    // Mutation for sending a message
    const { mutate: sendMessage, isPending } = useMutation({
        mutationFn: async (currentMessages: Message[]) => {
            const {
                data: { session },
            } = await supabase.auth.getSession();
            if (!session) throw new Error("Not authenticated.");

            const question = currentMessages[currentMessages.length - 1].text;
            const history = currentMessages.slice(0, -1).map((msg) => ({
                role: msg.isUserMessage ? "user" : "model",
                parts: [{ text: msg.text }],
            }));

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/mentor-chat`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${session.access_token}`,
                    },
                    body: JSON.stringify({
                        question,
                        history,
                        sessionId: currentSessionId,
                        language: selectedLanguage,
                    }),
                }
            );

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(
                    errorData.message || "Failed to get an answer."
                );
            }
            const data = await response.json();
            return data.answer as string;
        },
        onSuccess: (answer) => {
            setMessages((prev) => [
                ...prev,
                { id: `ai-${Date.now()}`, text: answer, isUserMessage: false },
            ]);
            // Auto-save after response
            if (currentSessionId) {
                saveChatMutation.mutate();
            }
        },
        onError: (error: Error) => {
            toast.error(error.message);
            setMessages((prev) => prev.slice(0, -1));
        },
    });

    const handleSendMessage = () => {
        if (!input.trim()) return;
        const newMessages: Message[] = [
            ...messages,
            { id: `user-${Date.now()}`, text: input, isUserMessage: true },
        ];
        setMessages(newMessages);
        sendMessage(newMessages);
        setInput("");
    };

    const startNewChat = () => {
        setMessages([]);
        setCurrentSessionId(null);
    };

    const loadChatSession = (session: ChatSession) => {
        setMessages(session.messages);
        setCurrentSessionId(session.id);
        setShowHistory(false);
    };

    useEffect(() => {
        if (scrollAreaRef.current) {
            requestAnimationFrame(() => {
                scrollAreaRef.current?.scrollTo({
                    top: scrollAreaRef.current.scrollHeight,
                    behavior: "auto",
                });
            });
        }
    }, [messages]);

    return (
        <div className="flex h-[calc(100vh-200px)] relative">
            {/* Chat History Sidebar */}
            {showHistory && (
                <div className="absolute inset-0 z-50 bg-background md:relative md:inset-auto md:z-auto w-full md:w-64 border-r p-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold">{t("chatHistory")}</h3>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowHistory(false)}
                        >
                            ✕
                        </Button>
                    </div>
                    <Button
                        onClick={startNewChat}
                        className="w-full mb-4"
                        variant="outline"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        {t("newChat")}
                    </Button>
                    <ScrollArea className="h-[calc(100vh-300px)]">
                        {sessionsLoading ? (
                            <div className="flex justify-center py-4">
                                <Loader2 className="h-4 w-4 animate-spin" />
                            </div>
                        ) : (
                            chatSessions?.map((session) => (
                                <Button
                                    key={session.id}
                                    variant={
                                        currentSessionId === session.id
                                            ? "secondary"
                                            : "ghost"
                                    }
                                    className="w-full justify-start text-left mb-2 h-auto py-2"
                                    onClick={() => loadChatSession(session)}
                                >
                                    <div className="truncate">
                                        <div className="font-medium truncate">
                                            {session.title}
                                        </div>
                                        <div className="text-xs text-muted-foreground">
                                            {new Date(
                                                session.createdAt
                                            ).toLocaleDateString()}
                                        </div>
                                    </div>
                                </Button>
                            ))
                        )}
                    </ScrollArea>
                </div>
            )}

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col">
                <Card className="flex-1 flex flex-col shadow-md border bg-background/95 transition-all">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 border-b flex-shrink-0">
                        <CardTitle className="text-base font-semibold flex items-center gap-2">
                            <MessageSquare className="h-5 w-5 text-primary/80" />
                            {t("chatTitle")}
                        </CardTitle>
                        <div className="flex items-center gap-2">
                            <Button
                                variant={
                                    selectedLanguage === "en"
                                        ? "default"
                                        : "outline"
                                }
                                size="sm"
                                onClick={() => setSelectedLanguage("en")}
                                className="px-2"
                            >
                                🇺🇸 EN
                            </Button>
                            <Button
                                variant={
                                    selectedLanguage === "am"
                                        ? "default"
                                        : "outline"
                                }
                                size="sm"
                                onClick={() => setSelectedLanguage("am")}
                                className="px-2"
                            >
                                🇪🇹 አማርኛ
                            </Button>
                            <Button
                                variant={
                                    selectedLanguage === "om"
                                        ? "default"
                                        : "outline"
                                }
                                size="sm"
                                onClick={() => setSelectedLanguage("om")}
                                className="px-2"
                            >
                                🇪🇹 Afaan Oromo
                            </Button>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowHistory(!showHistory)}
                        >
                            <History className="h-4 w-4" />
                        </Button>
                    </CardHeader>

                    <CardContent className="flex-1 flex flex-col gap-4 p-4 overflow-hidden">
                        <ScrollArea
                            className="flex-1 pr-4 -mr-4"
                            ref={scrollAreaRef}
                        >
                            <div className="space-y-4">
                                {messages.length === 0 ? (
                                    <div className="text-center text-muted-foreground pt-10">
                                        <p>{t("welcome")}</p>
                                    </div>
                                ) : (
                                    messages.map((message) => (
                                        <div
                                            key={message.id}
                                            className={`flex gap-3 text-sm ${
                                                message.isUserMessage
                                                    ? "justify-end"
                                                    : "justify-start"
                                            }`}
                                        >
                                            {!message.isUserMessage && (
                                                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                                                    <Bot size={16} />
                                                </div>
                                            )}
                                            <div
                                                className={`prose dark:prose-invert rounded-lg px-3 py-2 max-w-sm ${
                                                    message.isUserMessage
                                                        ? "bg-blue-600 text-white"
                                                        : "bg-muted"
                                                }`}
                                            >
                                                <Markdown>
                                                    {message.text}
                                                </Markdown>
                                            </div>
                                            {message.isUserMessage && (
                                                <div className="bg-secondary text-secondary-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                                                    <User size={16} />
                                                </div>
                                            )}
                                        </div>
                                    ))
                                )}
                                {isPending && (
                                    <div className="flex gap-3 justify-start animate-fade-in">
                                        <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                                            <Loader2
                                                size={16}
                                                className="animate-spin"
                                            />
                                        </div>
                                        <div className="rounded-lg px-4 py-2 bg-muted">
                                            <p>Thinking...</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </ScrollArea>

                        <div className="flex-shrink-0 flex gap-2 items-center pt-4 border-t">
                            <Textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={t("askQuestion")}
                                className="flex-grow resize-none"
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSendMessage();
                                    }
                                }}
                                rows={1}
                                disabled={isPending}
                            />
                            <Button
                                onClick={handleSendMessage}
                                disabled={isPending || !input.trim()}
                                size="icon"
                            >
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
