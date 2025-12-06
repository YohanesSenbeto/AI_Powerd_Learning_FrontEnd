"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useSupabase } from "@/context/AuthContext";
import { toast } from "sonner";
import Markdown from "react-markdown";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2, Send, Route, Globe } from "lucide-react";

type Language = "en" | "am" | "om";

const translations = {
    en: {
        title: "Career Pathway Guide",
        placeholder: "Enter your career goal...",
        button: "Get Pathway",
        selectLanguage: "Select Language",
    },
    am: {
        title: "የሥራ መንገድ መራጭ",
        placeholder: "የሥራ ግብ ያስገቡ...",
        button: "መንገድ ለም",
        selectLanguage: "ቋንቋ ይምረጡ",
    },
    om: {
        title: "Qajeelfama Karaa Hojii",
        placeholder: "Kaayyoo hojii keessan galchaa...",
        button: "Karaa Argadhu",
        selectLanguage: "Afaan Filadhu",
    },
};

export default function Pathway() {
    const { supabase } = useSupabase();
    const [input, setInput] = useState("");
    const [pathway, setPathway] = useState("");
    const [selectedLanguage, setSelectedLanguage] = useState<Language>("en");

    const t = (key: string) =>
        translations[selectedLanguage][
            key as keyof (typeof translations)["en"]
        ] || key;

    const { mutate: getPathway, isPending } = useMutation({
        mutationFn: async (goal: string) => {
            const {
                data: { session },
            } = await supabase.auth.getSession();
            if (!session) throw new Error("Not authenticated.");

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/career-pathway`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${session.access_token}`,
                    },
                    body: JSON.stringify({ goal, language: selectedLanguage }),
                }
            );

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to get pathway.");
            }
            const data = await response.json();
            return data.pathway as string;
        },
        onSuccess: (path) => {
            setPathway(path);
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
    });

    const handleGetPathway = () => {
        if (!input.trim()) return;
        getPathway(input);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Route className="h-5 w-5" />
                        {t("title")}
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Language Selector */}
                    <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                            {t("selectLanguage")}:
                        </span>
                        <div className="flex gap-1">
                            {[
                                {
                                    code: "en" as Language,
                                    name: "🇺🇸 English",
                                    short: "EN",
                                },
                                {
                                    code: "am" as Language,
                                    name: "🇪🇹 አማርኛ",
                                    short: "አማ",
                                },
                                {
                                    code: "om" as Language,
                                    name: "🇪🇹 Afaan Oromoo",
                                    short: "ORO",
                                },
                            ].map((lang) => (
                                <Button
                                    key={lang.code}
                                    variant={
                                        selectedLanguage === lang.code
                                            ? "default"
                                            : "outline"
                                    }
                                    size="sm"
                                    onClick={() =>
                                        setSelectedLanguage(lang.code)
                                    }
                                    className="text-xs h-8"
                                >
                                    {lang.short}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={t("placeholder")}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    handleGetPathway();
                                }
                            }}
                            disabled={isPending}
                        />
                        <Button
                            onClick={handleGetPathway}
                            disabled={isPending || !input.trim()}
                        >
                            {isPending ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Send className="h-4 w-4" />
                            )}
                            {t("button")}
                        </Button>
                    </div>
                    {pathway && (
                        <ScrollArea className="h-96">
                            <div className="prose dark:prose-invert">
                                <Markdown>{pathway}</Markdown>
                            </div>
                        </ScrollArea>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
