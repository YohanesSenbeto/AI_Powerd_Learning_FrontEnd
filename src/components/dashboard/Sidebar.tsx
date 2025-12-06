import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import {
    BookOpen,
    UploadCloud,
    FileText,
    LogOut,
    MessageSquare,
    Brain,
    Route,
    Menu,
    X,
    Sun,
    Moon,
    ChevronLeft,
    ChevronRight,
    Home,
    Languages,
} from "lucide-react";
import { useState } from "react";

interface SidebarProps {
    onLogout: () => void;
    currentView: string;
    setCurrentView: (view: string) => void;
    collapsed: boolean;
    setCollapsed: (collapsed: boolean) => void;
}

export const Sidebar = ({
    onLogout,
    currentView,
    setCurrentView,
    collapsed,
    setCollapsed,
}: SidebarProps) => {
    const { theme, setTheme } = useTheme();
    const [selectedLanguage, setSelectedLanguage] = useState<
        "en" | "am" | "om"
    >("en");

    const menuItems = [
        {
            id: "chat",
            icon: MessageSquare,
            title: "AI Chat Mentor",
            description: "Get instant answers to your learning questions",
        },
        {
            id: "upload",
            icon: UploadCloud,
            title: "Upload Materials",
            description: "Upload PDFs, docs for AI analysis",
        },
        {
            id: "materials",
            icon: FileText,
            title: "Your Materials",
            description: "View and manage uploaded documents",
        },
        {
            id: "hard-concept",
            icon: Brain,
            title: "Concept Explainer",
            description: "Explain complex topics in simple terms",
        },
        {
            id: "pathway",
            icon: Route,
            title: "Career Pathway",
            description: "Get personalized career guidance",
        },
        {
            id: "theme-toggle",
            icon: theme === "dark" ? Sun : Moon,
            title: theme === "dark" ? "Light Mode" : "Dark Mode",
            description: "Toggle between light and dark theme",
        },
        {
            id: "language-selector",
            icon: Languages,
            title: `Language: ${
                selectedLanguage === "en"
                    ? "English"
                    : selectedLanguage === "am"
                    ? "አማርኛ"
                    : "Afaan Oromo"
            }`,
            description: "Change interface language",
        },
        {
            id: "logout",
            icon: LogOut,
            title: "Logout",
            description: "Sign out of your account",
        },
    ];

    return (
        <>
            {/* Sidebar Overlay for Mobile */}
            {collapsed && (
                <div
                    className="fixed inset-0 z-30 bg-black/50 md:hidden"
                    onClick={() => setCollapsed(false)}
                />
            )}

            <aside
                className={`
                fixed top-0 left-0 z-40 h-screen flex-col justify-between
                border-r border-slate-200 bg-white/95 backdrop-blur-lg
                dark:border-slate-800 dark:bg-slate-900/95
                transition-all duration-300 ease-in-out
                ${
                    collapsed
                        ? "translate-x-0"
                        : "-translate-x-full md:translate-x-0"
                }
                ${collapsed ? "w-64" : "w-16 md:w-64"}
            `}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                        <div className="flex items-center justify-between">
                            <div
                                className={`flex items-center gap-2 ${
                                    collapsed
                                        ? "md:justify-center"
                                        : "justify-start"
                                }`}
                            >
                                {/* Go to Dashboard Button - Mobile Only (replaces burger menu) */}
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="md:hidden h-8 px-3"
                                    onClick={() => (window.location.href = "/")}
                                    title="Go to Home"
                                >
                                    <Home className="h-4 w-4 mr-2" />
                                    Home
                                </Button>

                                <Link
                                    href="/"
                                    className="flex items-center gap-2"
                                >
                                    <BookOpen className="h-8 w-8 text-blue-500 flex-shrink-0" />
                                    <span
                                        className={`text-xl font-bold tracking-tight text-slate-800 dark:text-slate-200 ${
                                            collapsed
                                                ? "hidden md:block"
                                                : "block"
                                        }`}
                                    >
                                        AI Mentor
                                    </span>
                                </Link>
                            </div>

                            <div className="flex items-center gap-2">
                                {/* Theme Toggle - Desktop Only */}
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() =>
                                        setTheme(
                                            theme === "dark" ? "light" : "dark"
                                        )
                                    }
                                    className="hidden md:flex h-8 w-8 p-0"
                                    title="Toggle theme"
                                >
                                    {theme === "dark" ? (
                                        <Sun className="h-4 w-4" />
                                    ) : (
                                        <Moon className="h-4 w-4" />
                                    )}
                                </Button>

                                {/* Collapse Button - Desktop Only */}
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="hidden md:flex h-8 w-8 p-0"
                                    onClick={() => setCollapsed(!collapsed)}
                                >
                                    {collapsed ? (
                                        <ChevronRight className="h-4 w-4" />
                                    ) : (
                                        <ChevronLeft className="h-4 w-4" />
                                    )}
                                </Button>

                                {/* Close Button - Mobile Only */}
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="md:hidden h-8 w-8 p-0"
                                    onClick={() => setCollapsed(false)}
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-4 space-y-2">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = currentView === item.id;

                            return (
                                <div key={item.id}>
                                    <button
                                        onClick={() => {
                                            if (item.id === "theme-toggle") {
                                                setTheme(
                                                    theme === "dark"
                                                        ? "light"
                                                        : "dark"
                                                );
                                            } else if (
                                                item.id === "language-selector"
                                            ) {
                                                // Cycle through languages: en -> am -> om -> en
                                                setSelectedLanguage((prev) =>
                                                    prev === "en"
                                                        ? "am"
                                                        : prev === "am"
                                                        ? "om"
                                                        : "en"
                                                );
                                            } else if (item.id === "logout") {
                                                onLogout();
                                            } else {
                                                setCurrentView(item.id);
                                            }
                                            // Close mobile menu after selection
                                            setCollapsed(false);
                                        }}
                                        className={`
                                            flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left
                                            transition-all duration-200 group
                                            ${
                                                isActive
                                                    ? "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 shadow-sm"
                                                    : item.id === "theme-toggle"
                                                    ? "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                                                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                                            }
                                            ${
                                                collapsed
                                                    ? "justify-center md:justify-start"
                                                    : "justify-start"
                                            }
                                        `}
                                        title={
                                            collapsed ? item.title : undefined
                                        }
                                    >
                                        <Icon
                                            className={`h-5 w-5 flex-shrink-0 ${
                                                isActive
                                                    ? "text-blue-600"
                                                    : "text-slate-500"
                                            }`}
                                        />
                                        <div
                                            className={`flex-1 min-w-0 ${
                                                collapsed
                                                    ? "hidden md:block"
                                                    : "block"
                                            }`}
                                        >
                                            <div className="font-medium truncate">
                                                {item.title}
                                            </div>
                                            <div
                                                className={`text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-tight ${
                                                    collapsed
                                                        ? "hidden"
                                                        : "block"
                                                }`}
                                            >
                                                {item.description}
                                            </div>
                                        </div>
                                    </button>
                                </div>
                            );
                        })}
                    </nav>
                </div>
            </aside>
        </>
    );
};
