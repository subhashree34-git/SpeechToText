import { z } from "zod";

export const transcriptSegmentSchema = z.object({
  id: z.string(),
  text: z.string(),
  timestamp: z.number(),
  isFinal: z.boolean(),
});

export type TranscriptSegment = z.infer<typeof transcriptSegmentSchema>;

export const transcriptionSchema = z.object({
  segments: z.array(transcriptSegmentSchema),
  fullText: z.string(),
});

export type Transcription = z.infer<typeof transcriptionSchema>;
