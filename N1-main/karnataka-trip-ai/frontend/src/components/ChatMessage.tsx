import { User, Bot } from "lucide-react";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
}

// Extract only valid image URLs
const extractImageUrls = (text: string) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const urls = text.match(urlRegex) || [];

  return urls
    .map((u) => u.trim())
    .filter(
      (url) =>
        url &&
        !url.includes("undefined") &&
        !url.includes("null") &&
        (
          url.includes("unsplash.com") ||
          url.endsWith(".jpg") ||
          url.endsWith(".jpeg") ||
          url.endsWith(".png") ||
          url.endsWith(".webp")
        )
    );
};

// Remove image URLs from message body
const removeImageUrls = (text: string, imageUrls: string[]) => {
  let cleaned = text;
  imageUrls.forEach((url) => {
    cleaned = cleaned.replace(url, "");
  });

  cleaned = cleaned.replace(/🖼️/g, ""); // remove image tokens

  return cleaned.trim();
};

const ChatMessage = ({ role, content }: ChatMessageProps) => {
  // Filter final clean URLs
  const rawImageUrls = extractImageUrls(content);
  const imageUrls = rawImageUrls.filter((url) => url && url.length > 5);

  const cleanedContent = removeImageUrls(content, imageUrls);

  return (
    <div
      className={cn(
        "flex flex-col gap-3 p-4 rounded-lg animate-in fade-in slide-in-from-bottom-2 duration-300",
        role === "user"
          ? "bg-muted/50 ml-auto max-w-[85%]"
          : "bg-card max-w-[90%]"
      )}
    >
      {/* Avatar + Text */}
      <div className="flex gap-3">
        <div
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-md",
            role === "user"
              ? "bg-primary text-primary-foreground"
              : "bg-gradient-to-br from-primary via-secondary to-accent text-white shadow-warm"
          )}
        >
          {role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        </div>

        <div className="flex-1 space-y-2 overflow-hidden">
          <div
            className="text-sm leading-relaxed whitespace-pre-wrap prose prose-sm max-w-none
            prose-h1:text-xl prose-h2:text-lg prose-h3:text-base prose-h1:font-bold
            prose-h2:font-semibold prose-h3:font-medium prose-ul:list-disc prose-ul:pl-5
            prose-li:my-1 prose-strong:text-foreground"
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {cleanedContent}
            </ReactMarkdown>
          </div>
        </div>
      </div>

      {/* Image Slider — ONLY show when real images exist */}
      {imageUrls.length > 0 && (
        <div className="flex gap-3 overflow-x-auto py-2">
          {imageUrls.map((url, index) => (
            <img
              key={index}
              src={url}
              alt="Preview"
              className="h-40 w-56 rounded-xl shadow-md border object-cover flex-shrink-0"
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
