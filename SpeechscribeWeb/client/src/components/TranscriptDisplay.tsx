import { ScrollArea } from "@/components/ui/scroll-area";
import { FileText } from "lucide-react";

interface TranscriptSegment {
  id: string;
  text: string;
  timestamp: number;
  isFinal: boolean;
}

interface TranscriptDisplayProps {
  segments: TranscriptSegment[];
}

function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit',
    hour12: false 
  });
}

export default function TranscriptDisplay({ segments }: TranscriptDisplayProps) {
  if (segments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 text-muted-foreground gap-4">
        <FileText className="w-12 h-12" />
        <p className="text-sm">Your transcription will appear here</p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-96 w-full rounded-xl border border-border p-6" data-testid="transcript-display">
      <div className="space-y-3 font-mono text-base leading-relaxed">
        {segments.map((segment) => (
          <div key={segment.id} className="flex gap-4">
            <span className="text-xs text-muted-foreground whitespace-nowrap pt-1">
              {formatTimestamp(segment.timestamp)}
            </span>
            <p className={`flex-1 ${!segment.isFinal ? 'text-muted-foreground italic' : ''}`}>
              {segment.text}
            </p>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
