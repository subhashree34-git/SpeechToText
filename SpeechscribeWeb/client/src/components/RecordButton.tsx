import { Mic, Square } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RecordButtonProps {
  isRecording: boolean;
  onToggle: () => void;
  disabled?: boolean;
}

export default function RecordButton({ isRecording, onToggle, disabled }: RecordButtonProps) {
  return (
    <Button
      size="icon"
      variant={isRecording ? "destructive" : "default"}
      onClick={onToggle}
      disabled={disabled}
      data-testid={isRecording ? "button-stop-recording" : "button-start-recording"}
      className={`w-24 h-24 rounded-full ${isRecording ? 'animate-pulse' : ''}`}
    >
      {isRecording ? (
        <Square className="w-10 h-10" fill="currentColor" />
      ) : (
        <Mic className="w-10 h-10" />
      )}
    </Button>
  );
}
