import { useEffect, useRef, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { DraftSelection } from "@/lib/craftExperiments";

interface WritingCanvasProps {
  content: string;
  onContentChange: (content: string) => void;
  onPassageSelect?: (selection: DraftSelection) => void;
  placeholder?: string;
}

export const WritingCanvas = ({ content, onContentChange, onPassageSelect, placeholder }: WritingCanvasProps) => {
  const [isFocused, setIsFocused] = useState(false);

  const textarea = useRef<HTMLTextAreaElement>(null);

  // The native select event also covers changes made with touch selection handles.
  useEffect(() => {
    const field = textarea.current;
    if (!field || !onPassageSelect) return;
    const capture = () => {
      const { selectionStart: start, selectionEnd: end, value: source } = field;
      if (end > start) onPassageSelect({ start, end, text: source.slice(start, end), source });
    };
    field.addEventListener("select", capture);
    return () => field.removeEventListener("select", capture);
  }, [onPassageSelect]);

  return (
    <Card className={cn(
      "border-none shadow-none bg-card/50 backdrop-blur-sm transition-all duration-300",
      isFocused && "bg-card/80 shadow-lg"
    )}>
      <div className="p-4 sm:p-8">
        <Textarea
          id="poem-content"
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
          ref={textarea}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder || "Begin your verse..."}
          className={cn(
            "min-h-[500px] resize-none border-none bg-transparent",
            "font-literary text-lg leading-relaxed tracking-wide",
            "placeholder:text-muted-foreground/60 placeholder:italic",
            "focus-visible:ring-2 motion-reduce:transition-none",
            "text-foreground/90"
          )}
        />
      </div>
    </Card>
  );
};