import { useState } from "react";
import StatusIndicator from "../StatusIndicator";
import { Button } from "@/components/ui/button";

export default function StatusIndicatorExample() {
  const [status, setStatus] = useState<"idle" | "recording" | "processing" | "error">("idle");

  return (
    <div className="flex flex-col items-center gap-6 min-h-[200px] justify-center">
      <StatusIndicator status={status} errorMessage="Microphone access denied" />
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setStatus("idle")}>Idle</Button>
        <Button size="sm" variant="outline" onClick={() => setStatus("recording")}>Recording</Button>
        <Button size="sm" variant="outline" onClick={() => setStatus("processing")}>Processing</Button>
        <Button size="sm" variant="outline" onClick={() => setStatus("error")}>Error</Button>
      </div>
    </div>
  );
}
