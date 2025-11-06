import { Mic, Circle, AlertCircle, Loader2 } from "lucide-react";

type RecordingStatus = "idle" | "recording" | "processing" | "error";

interface StatusIndicatorProps {
  status: RecordingStatus;
  errorMessage?: string;
}

export default function StatusIndicator({ status, errorMessage }: StatusIndicatorProps) {
  const statusConfig = {
    idle: {
      icon: Mic,
      text: "Ready to Record",
      className: "text-muted-foreground",
    },
    recording: {
      icon: Circle,
      text: "Recording...",
      className: "text-destructive animate-pulse",
    },
    processing: {
      icon: Loader2,
      text: "Processing...",
      className: "text-primary animate-spin",
    },
    error: {
      icon: AlertCircle,
      text: errorMessage || "Error occurred",
      className: "text-destructive",
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className="flex items-center justify-center gap-3" data-testid={`status-${status}`}>
      <Icon className={`w-5 h-5 ${config.className}`} />
      <span className="text-sm font-medium uppercase tracking-wide">
        {config.text}
      </span>
    </div>
  );
}
