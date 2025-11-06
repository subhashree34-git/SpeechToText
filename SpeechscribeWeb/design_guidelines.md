# Speech-to-Text Application Design Guidelines

## Design Approach
**System-Based Approach**: Modern Material Design-inspired system focused on clarity, usability, and functional efficiency. This utility-focused application prioritizes clear visual hierarchy, intuitive controls, and readable output over decorative elements.

## Core Design Principles
1. **Clarity First**: Every element serves a functional purpose
2. **Status Transparency**: Recording state must be immediately obvious
3. **Readability**: Transcribed text is the primary content - optimize for legibility
4. **Minimal Cognitive Load**: Simple, predictable interface

## Layout System

**Spacing Primitives**: Use Tailwind units of 3, 4, 6, 8, and 12 for consistent rhythm
- Component padding: p-6, p-8
- Section spacing: gap-4, gap-6, gap-8
- Container margins: m-4, m-6
- Button padding: px-6 py-3, px-8 py-4

**Container Structure**:
- Main container: max-w-4xl mx-auto px-4 py-8
- Single-column centered layout for focused interaction
- Vertical stacking of components with clear separation

## Typography Hierarchy

**Font Selection**: 
- Primary: Inter or DM Sans (via Google Fonts CDN)
- Monospace: JetBrains Mono or Roboto Mono for transcription output

**Type Scale**:
- App Title: text-3xl font-bold (if included)
- Section Headers: text-xl font-semibold
- Control Labels: text-sm font-medium uppercase tracking-wide
- Transcription Text: text-base font-normal leading-relaxed
- Status Messages: text-sm font-medium
- Timestamps: text-xs font-mono

## Component Library

### Recording Control Panel
- **Layout**: Centered card with rounded-2xl borders, elevated shadow
- **Padding**: p-8
- **Content**: 
  - Large circular record button (min-w-24 min-h-24) with icon from Heroicons
  - Status indicator text positioned above button
  - Secondary controls (clear, download) in horizontal row below
  - Visual recording indicator (pulsing element) when active

### Status Indicator
- **Position**: Centered above control button
- **Content**: Icon + text combination
- **States**:
  - Idle: Microphone icon with "Ready to Record"
  - Recording: Animated pulse icon with "Recording..."
  - Processing: Loading spinner with "Processing..."
  - Error: Alert icon with error message

### Transcription Display Area
- **Container**: Full-width section below controls
- **Styling**: 
  - Bordered container with rounded-xl
  - Minimum height: min-h-64
  - Maximum height with scroll: max-h-96 overflow-y-auto
  - Padding: p-6
- **Content**:
  - Monospace font for transcribed text
  - Timestamps inline with text segments
  - Empty state message when no transcription
  - Auto-scroll to latest content

### Action Buttons
- **Primary Button** (Record/Stop):
  - Large, prominent size: w-24 h-24 rounded-full
  - Icon-only design with clear visual state change
  - Shadow elevation to indicate clickability
  
- **Secondary Buttons** (Clear, Download):
  - Standard size: px-6 py-3
  - Text + icon combinations using Heroicons
  - Horizontal layout with gap-3
  - Outlined style for visual hierarchy

### Permission Request Modal (if needed)
- **Layout**: Centered overlay with backdrop blur
- **Content**: 
  - Microphone icon from Heroicons
  - Clear explanation text
  - Primary action button
  - Padding: p-8, rounded-2xl

## Page Structure

**Single-Page Application Layout**:

1. **Header Section** (optional, minimal):
   - App name/logo aligned left
   - About/help icon aligned right
   - Padding: px-6 py-4
   - Subtle bottom border

2. **Main Content Area**:
   - Vertical center alignment for controls
   - Spacing: space-y-8
   - Components stacked:
     - Status indicator
     - Recording control panel
     - Transcription display
     - Action buttons row

3. **Footer** (optional):
   - Minimal: "Powered by Deepgram" text
   - Centered, text-sm
   - Padding: py-6

## Visual Feedback & States

**Recording Active State**:
- Pulsing animation on record button (subtle, 2s duration)
- Status text update
- Visual indicator (small pulsing dot)

**Processing State**:
- Subtle loading spinner
- Button disabled appearance
- Status text update

**Error State**:
- Alert icon display
- Error message in designated area
- Maintain readability without aggressive styling

**Success States**:
- Smooth text appearance for new transcriptions
- No celebratory animations (focus on content)

## Accessibility Implementation

**Keyboard Navigation**:
- Tab order: Record button → Secondary actions → Transcription area
- Spacebar to start/stop recording
- Clear focus indicators (ring-2 ring-offset-2)

**Screen Reader Support**:
- ARIA labels on all interactive elements
- Live region for transcription updates (aria-live="polite")
- Status announcements for recording state changes

**Visual Accessibility**:
- Minimum touch targets: 44x44px
- Clear contrast ratios for all text
- Icon + text combinations (never icon-only for critical actions except main record button which is visually distinct)

## Responsive Behavior

**Desktop (lg and up)**:
- Max container width: max-w-4xl
- Generous spacing: p-8
- Side-by-side secondary buttons

**Tablet (md)**:
- Reduced container: max-w-2xl
- Moderate spacing: p-6
- Maintained layout structure

**Mobile (base)**:
- Full-width containers with px-4
- Stacked button layout
- Reduced font sizes where appropriate
- Larger touch targets: Record button w-32 h-32

## Icon System
Use **Heroicons** (solid and outline variants) via CDN:
- Microphone (recording controls)
- Stop (stop recording)
- Play/Pause (playback if implemented)
- Download (export transcription)
- Trash (clear transcription)
- ExclamationTriangle (errors)
- CheckCircle (success states)

## Performance Considerations
- Lazy load transcription content in chunks if very long
- Debounce scroll events in transcription area
- Minimal animation budget (only recording pulse and loading spinner)
- Optimize for real-time text updates without layout thrashing