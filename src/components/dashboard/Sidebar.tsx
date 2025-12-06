import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    BookOpen,
    UploadCloud,
    FileText,
    LogOut,
    MessageSquare,
    Brain,
    Route,
} from "lucide-react";

interface SidebarProps {
    onLogout: () => void;
    currentView: string;
    setCurrentView: (view: string) => void;
}

export const Sidebar = ({
    onLogout,
    currentView,
    setCurrentView,
}: SidebarProps) => (
    <aside className="fixed top-0 left-0 z-40 hidden h-screen w-64 flex-col justify-between border-r border-slate-200 bg-white/70 p-6 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-900/70 md:flex">
        <div>
            <Link href="/" className="flex items-center gap-2 mb-10">
                <BookOpen className="h-8 w-8 text-blue-500" />
                <span className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-200">
                    AI Mentor
                </span>
            </Link>
            <nav className="space-y-2">
                <button
                    onClick={() => setCurrentView("chat")}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-base font-semibold transition ${
                        currentView === "chat"
                            ? "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300"
                            : "text-slate-700 dark:text-slate-300 hover:bg-blue-100 dark:hover:bg-blue-900/50"
                    }`}
                >
                    <MessageSquare className="h-5 w-5" />
                    <span>Chat</span>
                </button>
                <button
                    onClick={() => setCurrentView("upload")}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-base font-semibold transition ${
                        currentView === "upload"
                            ? "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300"
                            : "text-slate-700 dark:text-slate-300 hover:bg-blue-100 dark:hover:bg-blue-900/50"
                    }`}
                >
                    <UploadCloud className="h-5 w-5" />
                    <span>Upload</span>
                </button>
                <button
                    onClick={() => setCurrentView("materials")}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-base font-semibold transition ${
                        currentView === "materials"
                            ? "bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300"
                            : "text-slate-700 dark:text-slate-300 hover:bg-purple-100 dark:hover:bg-purple-900/50"
                    }`}
                >
                    <FileText className="h-5 w-5" />
                    <span>Materials</span>
                </button>
                <button
                    onClick={() => setCurrentView("hard-concept")}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-base font-semibold transition ${
                        currentView === "hard-concept"
                            ? "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300"
                            : "text-slate-700 dark:text-slate-300 hover:bg-green-100 dark:hover:bg-green-900/50"
                    }`}
                >
                    <Brain className="h-5 w-5" />
                    <span>Hard Concept</span>
                </button>
                <button
                    onClick={() => setCurrentView("pathway")}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-base font-semibold transition ${
                        currentView === "pathway"
                            ? "bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300"
                            : "text-slate-700 dark:text-slate-300 hover:bg-orange-100 dark:hover:bg-orange-900/50"
                    }`}
                >
                    <Route className="h-5 w-5" />
                    <span>Pathway</span>
                </button>
            </nav>
        </div>
        <Button
            onClick={onLogout}
            variant="ghost"
            className="w-full justify-start gap-3 text-slate-600 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400"
        >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
        </Button>
    </aside>
);
