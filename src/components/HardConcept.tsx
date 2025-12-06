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
import { Loader2, Send, Brain, Globe } from "lucide-react";

type Language = "en" | "am" | "om";

const translations = {
    en: {
        title: "Hard Concept Explainer",
        placeholder: "Enter a hard concept...",
        button: "Explain",
        selectLanguage: "Select Language",
    },
    am: {
        title: "አስቸጋሪ አገገር መተርጎሚያ",
        placeholder: "አስቸጋሪ አገገር ያስገቡ...",
        button: "መተርጎም",
        selectLanguage: "ቋንቋ ይምረጡ",
    },
    om: {
        title: "Ibsa Yaada Rakkisoo",
        placeholder: "Yaada rakkisoo galchaa...",
        button: "Ibsi",
        selectLanguage: "Afaan Filadhu",
    },
};

export default function HardConcept() {
    const { supabase } = useSupabase();
    const [input, setInput] = useState("");
    const [explanation, setExplanation] = useState("");
    const [selectedLanguage, setSelectedLanguage] = useState<Language>("en");

    const t = (key: string) =>
        translations[selectedLanguage][
            key as keyof (typeof translations)["en"]
        ] || key;

    const { mutate: explainConcept, isPending } = useMutation({
        mutationFn: async (concept: string) => {
            const {
                data: { session },
            } = await supabase.auth.getSession();
            if (!session) throw new Error("Not authenticated.");

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/explain-concept`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${session.access_token}`,
                    },
                    body: JSON.stringify({
                        concept,
                        language: selectedLanguage,
                    }),
                }
            );

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(
                    errorData.message || "Failed to explain concept."
                );
            }
            const data = await response.json();
            return data.explanation as string;
        },
        onSuccess: (exp) => {
            setExplanation(exp);
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
    });

    const handleExplain = () => {
        if (!input.trim()) return;
        explainConcept(input);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Brain className="h-5 w-5" />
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
                                    handleExplain();
                                }
                            }}
                            disabled={isPending}
                        />
                        <Button
                            onClick={handleExplain}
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
                    {explanation && (
                        <ScrollArea className="h-96">
                            <div className="prose dark:prose-invert">
                                <Markdown>{explanation}</Markdown>
                            </div>
                        </ScrollArea>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
