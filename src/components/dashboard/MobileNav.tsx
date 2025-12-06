import {
    UploadCloud,
    FileText,
    LogOut,
    MessageSquare,
    Brain,
    Route,
} from "lucide-react";

interface MobileNavProps {
    onLogout: () => void;
    currentView: string;
    setCurrentView: (view: string) => void;
}

export const MobileNav = ({
    onLogout,
    currentView,
    setCurrentView,
}: MobileNavProps) => (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-5 items-center border-t border-slate-200 bg-white/80 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-900/80 md:hidden">
        <button
            onClick={() => setCurrentView("chat")}
            className={`flex flex-col items-center gap-1 text-xs transition-colors ${
                currentView === "chat"
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-slate-600 dark:text-slate-400"
            }`}
        >
            <MessageSquare className="h-5 w-5" />
            <span>AI Chat</span>
        </button>
        <button
            onClick={() => setCurrentView("upload")}
            className={`flex flex-col items-center gap-1 text-xs transition-colors ${
                currentView === "upload"
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-slate-600 dark:text-slate-400"
            }`}
        >
            <UploadCloud className="h-5 w-5" />
            <span>Upload</span>
        </button>
        <button
            onClick={() => setCurrentView("materials")}
            className={`flex flex-col items-center gap-1 text-xs transition-colors ${
                currentView === "materials"
                    ? "text-purple-600 dark:text-purple-400"
                    : "text-slate-600 dark:text-slate-400"
            }`}
        >
            <FileText className="h-5 w-5" />
            <span>Files</span>
        </button>
        <button
            onClick={() => setCurrentView("hard-concept")}
            className={`flex flex-col items-center gap-1 text-xs transition-colors ${
                currentView === "hard-concept"
                    ? "text-green-600 dark:text-green-400"
                    : "text-slate-600 dark:text-slate-400"
            }`}
        >
            <Brain className="h-5 w-5" />
            <span>Concept</span>
        </button>
        <button
            onClick={() => setCurrentView("pathway")}
            className={`flex flex-col items-center gap-1 text-xs transition-colors ${
                currentView === "pathway"
                    ? "text-orange-600 dark:text-orange-400"
                    : "text-slate-600 dark:text-slate-400"
            }`}
        >
            <Route className="h-5 w-5" />
            <span>Career</span>
        </button>
    </nav>
);
