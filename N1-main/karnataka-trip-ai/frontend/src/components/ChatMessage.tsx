import { User, Bot } from "lucide-react";
import { cn } from "@/lib/utils";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
}

const ChatMessage = ({ role, content }: ChatMessageProps) => {
  return (
    <div
      className={cn(
        "flex gap-3 p-4 rounded-lg animate-in fade-in slide-in-from-bottom-2 duration-300",
        role === "user" ? "bg-muted/50 ml-auto max-w-[85%]" : "bg-card max-w-[90%]"
      )}
    >
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md",
          role === "user"
            ? "bg-primary text-primary-foreground"
            : "bg-gradient-to-br from-primary via-secondary to-accent text-white shadow-warm"
        )}
      >
        {role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>
      <div className="flex-1 space-y-2 overflow-hidden">
        <div 
          // Apply the prose classes to the parent div for styling the rendered Markdown HTML
          className="text-sm leading-relaxed whitespace-pre-wrap prose prose-sm max-w-none 
                     prose-h1:text-xl prose-h2:text-lg prose-h3:text-base prose-h1:font-bold 
                     prose-h2:font-semibold prose-h3:font-medium prose-ul:list-disc prose-ul:pl-5 
                     prose-li:my-1 prose-strong:text-foreground"
        >
          <ReactMarkdown
            children={content} 
            remarkPlugins={[remarkGfm]}
          />
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;