import { useState } from "react";
import RecordButton from "../RecordButton";

export default function RecordButtonExample() {
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <RecordButton
        isRecording={isRecording}
        onToggle={() => {
          setIsRecording(!isRecording);
          console.log(isRecording ? 'Stopped recording' : 'Started recording');
        }}
      />
    </div>
  );
}
