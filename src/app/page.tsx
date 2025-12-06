// src/app/page.tsx
"use client";

import { useSupabase } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import {
    UploadCloud,
    FileText,
    HelpCircle,
    MessageSquare,
    Loader2,
    Brain,
    Route,
    Sparkles,
    Target,
    Users,
    BookOpen,
    ChevronRight,
    Play,
    Star,
    Award,
    TrendingUp,
} from "lucide-react";

// Interactive Hero Section Component
function InteractiveHero() {
    const [currentFeature, setCurrentFeature] = useState(0);
    const features = [
        "AI-Powered Learning",
        "Personalized Pathways",
        "Concept Explanation",
        "File Analysis",
        "Career Guidance",
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentFeature((prev) => (prev + 1) % features.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative w-full py-20 md:py-32 lg:py-40 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-blue-900 dark:to-indigo-900 overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
                <div className="absolute top-40 left-1/2 w-60 h-60 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
            </div>

            <div className="container relative px-4 md:px-6 text-center">
                <div className="inline-flex items-center gap-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-slate-200 dark:border-slate-700">
                    <Sparkles className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        ✨ AI-Powered Education for Ethiopian Youth
                    </span>
                </div>

                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl mb-6">
                    <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                        Unlock Your Potential
                    </span>
                    <br />
                    <span className="text-slate-900 dark:text-white">
                        with AI Learning
                    </span>
                </h1>

                <div className="h-8 mb-6">
                    <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 font-medium">
                        {features[currentFeature]}
                        <span className="animate-pulse">|</span>
                    </p>
                </div>

                <p className="mx-auto max-w-[700px] text-slate-600 dark:text-slate-300 md:text-xl mb-8 leading-relaxed">
                    Transform your learning journey with personalized AI
                    mentorship, concept explanations, and career guidance
                    tailored for Ethiopian students and professionals.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                    <Button
                        asChild
                        size="lg"
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                        <Link
                            href="/signup"
                            className="flex items-center gap-2"
                        >
                            <Play className="h-5 w-5" />
                            Start Learning Free
                        </Link>
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        asChild
                        className="border-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-300"
                    >
                        <Link href="/login" className="flex items-center gap-2">
                            <Users className="h-5 w-5" />
                            Join Community
                        </Link>
                    </Button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
                    <div className="text-center">
                        <div className="text-2xl md:text-3xl font-bold text-blue-600 dark:text-blue-400">
                            10K+
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                            Students Helped
                        </div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl md:text-3xl font-bold text-purple-600 dark:text-purple-400">
                            500+
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                            Concepts Explained
                        </div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl md:text-3xl font-bold text-green-600 dark:text-green-400">
                            95%
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                            Success Rate
                        </div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl md:text-3xl font-bold text-orange-600 dark:text-orange-400">
                            24/7
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                            AI Support
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// Interactive Features Section
function InteractiveFeatures() {
    const features = [
        {
            icon: <Brain className="h-8 w-8 text-blue-600" />,
            title: "AI Concept Explainer",
            description:
                "Upload files or ask questions to get complex academic concepts explained in simple Amharic or English.",
            badge: "Most Popular",
            color: "blue",
        },
        {
            icon: <Route className="h-8 w-8 text-purple-600" />,
            title: "Personalized Learning Paths",
            description:
                "Get customized study timelines and career pathways based on your goals and available time.",
            badge: "Smart AI",
            color: "purple",
        },
        {
            icon: <UploadCloud className="h-8 w-8 text-green-600" />,
            title: "Smart File Analysis",
            description:
                "Upload PDFs, documents, or notes to receive instant summaries, key points, and interactive quizzes.",
            badge: "File Upload",
            color: "green",
        },
        {
            icon: <Target className="h-8 w-8 text-orange-600" />,
            title: "Career Guidance",
            description:
                "Connect with Ethiopian job markets, internships, and mentorship opportunities tailored to your skills.",
            badge: "Career Focus",
            color: "orange",
        },
        {
            icon: <MessageSquare className="h-8 w-8 text-pink-600" />,
            title: "24/7 AI Mentor",
            description:
                "Chat with your personal AI tutor anytime for homework help, study tips, and academic guidance.",
            badge: "Always Available",
            color: "pink",
        },
        {
            icon: <TrendingUp className="h-8 w-8 text-indigo-600" />,
            title: "Progress Tracking",
            description:
                "Monitor your learning journey with detailed analytics and personalized improvement suggestions.",
            badge: "Analytics",
            color: "indigo",
        },
    ];

    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-slate-900">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16">
                    <Badge variant="secondary" className="mb-4">
                        <Award className="h-4 w-4 mr-1" />
                        Ethiopian Education Innovation
                    </Badge>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl mb-4">
                        Your AI Learning Companion
                    </h2>
                    <p className="max-w-[900px] mx-auto text-muted-foreground md:text-xl">
                        Designed specifically for Ethiopian students and
                        professionals, our AI-powered platform bridges the gap
                        between potential and opportunity.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, index) => (
                        <Card
                            key={feature.title}
                            className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20"
                        >
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between mb-2">
                                    <div
                                        className={`p-3 rounded-lg bg-${feature.color}-100 dark:bg-${feature.color}-900/20`}
                                    >
                                        {feature.icon}
                                    </div>
                                    <Badge
                                        variant="outline"
                                        className="text-xs"
                                    >
                                        {feature.badge}
                                    </Badge>
                                </div>
                                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                                    {feature.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground leading-relaxed">
                                    {feature.description}
                                </p>
                                <div className="mt-4 flex items-center text-sm text-primary font-medium group-hover:translate-x-1 transition-transform">
                                    Learn more
                                    <ChevronRight className="h-4 w-4 ml-1" />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
// This is the component that contains the actual landing page content
function LandingPageContent() {
    return (
        <div className="flex flex-col min-h-screen">
            <InteractiveHero />
            <InteractiveFeatures />

            {/* Call to Action Section */}
            <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <div className="container px-4 md:px-6 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl mb-4">
                        Ready to Transform Your Learning Journey?
                    </h2>
                    <p className="max-w-[600px] mx-auto text-blue-100 md:text-xl mb-8">
                        Join thousands of Ethiopian students and professionals
                        who are unlocking their potential with AI-powered
                        education.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            asChild
                            size="lg"
                            variant="secondary"
                            className="bg-white text-blue-600 hover:bg-blue-50"
                        >
                            <Link
                                href="/signup"
                                className="flex items-center gap-2"
                            >
                                <Star className="h-5 w-5" />
                                Start Your Journey
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="border-white text-white hover:bg-white hover:text-blue-600"
                        >
                            <Link href="/login">Sign In to Continue</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-slate-50 dark:bg-slate-900">
                <p className="text-xs text-muted-foreground">
                    © 2025 AI Mentor Ethiopia. Empowering Education Through AI.
                </p>
                <div className="flex gap-4 text-xs text-muted-foreground">
                    <Link href="#" className="hover:text-primary">
                        Privacy
                    </Link>
                    <Link href="#" className="hover:text-primary">
                        Terms
                    </Link>
                    <Link href="#" className="hover:text-primary">
                        Support
                    </Link>
                </div>
            </footer>
        </div>
    );
}

// This is the main page component that handles the redirect logic
export default function HomePage() {
    const { user, isLoading } = useSupabase();
    const router = useRouter();

    useEffect(() => {
        // If the user session is loaded and a user exists, redirect to the dashboard
        if (!isLoading && user) {
            router.push("/dashboard");
        }
    }, [user, isLoading, router]);

    // While checking for a session, show a loading screen
    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    // If loading is done and there's no user, show the landing page
    if (!user) {
        return <LandingPageContent />;
    }

    // Fallback for the brief moment before redirect
    return null;
}
