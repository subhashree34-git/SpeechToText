import TranscriptDisplay from "../TranscriptDisplay";

export default function TranscriptDisplayExample() {
  const mockSegments = [
    {
      id: "1",
      text: "Hello, this is a test of the speech to text transcription system.",
      timestamp: Date.now() - 15000,
      isFinal: true,
    },
    {
      id: "2",
      text: "The system is working correctly and transcribing my speech in real-time.",
      timestamp: Date.now() - 10000,
      isFinal: true,
    },
    {
      id: "3",
      text: "This is still being transcribed...",
      timestamp: Date.now() - 2000,
      isFinal: false,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4">
      <TranscriptDisplay segments={mockSegments} />
    </div>
  );
}
