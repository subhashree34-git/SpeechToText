import { useState, useRef, useEffect } from "react";
import RecordButton from "@/components/RecordButton";
import StatusIndicator from "@/components/StatusIndicator";
import TranscriptDisplay from "@/components/TranscriptDisplay";
import ActionButtons from "@/components/ActionButtons";
import PermissionModal from "@/components/PermissionModal";
import FileUpload from "@/components/FileUpload";
import ThemeToggle from "@/components/ThemeToggle";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

type RecordingStatus = "idle" | "recording" | "processing" | "error";

interface TranscriptSegment {
  id: string;
  text: string;
  timestamp: number;
  isFinal: boolean;
}

export default function Home() {
  const [status, setStatus] = useState<RecordingStatus>("idle");
  const [segments, setSegments] = useState<TranscriptSegment[]>([]);
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>();
  const [activeTab, setActiveTab] = useState<string>("record");
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const requestMicrophonePermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      setShowPermissionModal(false);
      startRecording(stream);
    } catch (error) {
      console.error("Microphone permission denied:", error);
      setStatus("error");
      setErrorMessage("Microphone access denied");
      toast({
        variant: "destructive",
        title: "Permission Denied",
        description: "Please allow microphone access to use this app.",
      });
    }
  };

  const startRecording = (stream: MediaStream) => {
    try {
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          const newSegment: TranscriptSegment = {
            id: Date.now().toString(),
            text: "Transcribing audio...",
            timestamp: Date.now(),
            isFinal: false,
          };
          setSegments(prev => [...prev, newSegment]);
          
          setTimeout(() => {
            setSegments(prev => 
              prev.map(seg => 
                seg.id === newSegment.id 
                  ? { ...seg, text: "This is a demo transcription. Connect to Deepgram API for real transcription.", isFinal: true }
                  : seg
              )
            );
          }, 1500);
        }
      };

      mediaRecorder.start(3000);
      setStatus("recording");
      toast({
        title: "Recording Started",
        description: "Speak clearly into your microphone",
      });
    } catch (error) {
      console.error("Error starting recording:", error);
      setStatus("error");
      setErrorMessage("Failed to start recording");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
      setStatus("idle");
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
      
      toast({
        title: "Recording Stopped",
        description: "Your transcription is ready",
      });
    }
  };

  const handleToggleRecording = async () => {
    if (status === "recording") {
      stopRecording();
    } else {
      if (!streamRef.current) {
        setShowPermissionModal(true);
      } else {
        startRecording(streamRef.current);
      }
    }
  };

  const handleFileSelect = async (file: File) => {
    setStatus("processing");
    toast({
      title: "Processing File",
      description: `Transcribing ${file.name}...`,
    });

    setTimeout(() => {
      const newSegment: TranscriptSegment = {
        id: Date.now().toString(),
        text: `Demo transcription for uploaded file "${file.name}". Connect to Deepgram API for real transcription.`,
        timestamp: Date.now(),
        isFinal: true,
      };
      setSegments(prev => [...prev, newSegment]);
      setStatus("idle");
      
      toast({
        title: "File Processed",
        description: "Transcription complete",
      });
    }, 2000);
  };

  const handleClear = () => {
    setSegments([]);
    setStatus("idle");
    setErrorMessage(undefined);
    toast({
      title: "Cleared",
      description: "Transcription has been cleared",
    });
  };

  const handleDownload = () => {
    const text = segments.map(seg => `[${new Date(seg.timestamp).toLocaleTimeString()}] ${seg.text}`).join('\n\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transcription-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Downloaded",
      description: "Transcription saved to your device",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-semibold">Speech to Text</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2" data-testid="tabs-input-method">
              <TabsTrigger value="record" data-testid="tab-record">Record Audio</TabsTrigger>
              <TabsTrigger value="upload" data-testid="tab-upload">Upload File</TabsTrigger>
            </TabsList>
            
            <TabsContent value="record" className="space-y-6 mt-6">
              <Card className="p-8">
                <div className="flex flex-col items-center space-y-6">
                  <StatusIndicator status={status} errorMessage={errorMessage} />
                  <RecordButton
                    isRecording={status === "recording"}
                    onToggle={handleToggleRecording}
                    disabled={status === "processing"}
                  />
                </div>
              </Card>
            </TabsContent>
            
            <TabsContent value="upload" className="space-y-6 mt-6">
              <FileUpload
                onFileSelect={handleFileSelect}
                disabled={status === "processing"}
              />
            </TabsContent>
          </Tabs>

          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Transcription</h2>
            <TranscriptDisplay segments={segments} />
          </div>

          <ActionButtons
            onClear={handleClear}
            onDownload={handleDownload}
            disabled={status === "recording" || status === "processing"}
            hasContent={segments.length > 0}
          />

          <div className="text-center text-xs text-muted-foreground pt-6 border-t border-border">
            Powered by Deepgram
          </div>
        </div>
      </main>

      <PermissionModal
        isOpen={showPermissionModal}
        onRequestPermission={requestMicrophonePermission}
        onClose={() => setShowPermissionModal(false)}
      />
    </div>
  );
}
