import type { User } from "@supabase/supabase-js";

interface HeaderProps {
    user: User;
    currentView: string;
}

export const Header = ({ user, currentView }: HeaderProps) => {
    const getHeaderContent = () => {
        switch (currentView) {
            case "chat":
                return {
                    title: "AI Chat Mentor",
                    description:
                        "Get instant answers to your learning questions",
                };
            case "upload":
                return {
                    title: "Upload Materials",
                    description: "Upload PDFs, docs for AI analysis",
                };
            case "materials":
                return {
                    title: "Your Materials",
                    description: "View and manage uploaded documents",
                };
            case "hard-concept":
                return {
                    title: "Hard Concept Helper",
                    description: "Explain complex topics in simple terms",
                };
            case "pathway":
                return {
                    title: "Career Pathway",
                    description: "Get personalized career guidance",
                };
            default:
                return {
                    title: "Welcome back, sarasenbeto",
                    description:
                        "Upload and manage your study materials with ease.",
                };
        }
    };

    const { title, description } = getHeaderContent();

    return (
        <section className="mb-12 animate-fadeIn flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
            <div className="w-full sm:w-auto">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-50">
                    {title}
                </h1>
                <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm sm:text-base">
                    {description}
                </p>
            </div>
        </section>
    );
};
