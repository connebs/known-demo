# Known (Post-Date Flow)

**Voice-powered post-date feedback for smarter matchmaking.**

Known collects structured feedback after real-world dates through short, AI-guided voice debrief calls. The feedback loop helps Known understand what worked, what didn't, and how to make better matches over time.

---

## Post Date Flow — User Journey

The core experience is the **Post Date Flow**: a sequence that begins the morning after a date and ends with a match result. Here's the full breakdown.

### Step 1: Push Notification

The morning after a date (7–9 AM), the user receives a push notification:

> "Would you meet Karen again?"

This is the entry point. Tapping the notification opens the app directly into the Intro screen.

### Step 2: Intro Screen

The user sees their date's photo, the venue, and the time — then makes a simple **Yes / No** decision:

> "Would you meet Karen again?"

- **Yes** — User wants to see them again
- **No** — User doesn't want to continue

This binary response is the foundation of the mutual match system. Even if a user doesn't have time for a debrief call, they can push this to later, as they will receive a notification to complete the debrief call at a later time.

### Step 3: Debrief Primer

Based on the user's response, the app presents a contextual prompt before the debrief call:

| Response | Prompt | Tone |
|----------|--------|------|
| **Yes** | "So happy for you, let's debrief!" | Celebratory |
| **No** | "How can we do better next time?" | Constructive |

The user has two options:
- **"Give us feedback"** — Proceeds to the voice debrief call. 
- **"Ask me later"** — Defers feedback (returns to home, notification sent later)

### Step 4: Voice Debrief Call

A ~5-minute AI-guided voice call walks the user through structured feedback topics:

1. **Venue** — Was the location/restaurant good?
2. **First Impressions** — Initial reactions and chemistry
3. **Personality** — Deeper connection and conversation quality
4. **Reflections** — Overall takeaways and whether they'd go again

Topics auto-advance during the call with a visual checklist showing progress (completed, active, pending). A timer tracks call duration.

### Step 5: Debrief Questions (Branching)

The debrief adapts its questions based on the Yes/No decision:

**Yes path:**
- "What stood out to you?"
- Positive reinforcement questions

**No path:**
- "Why did you say no?"
- "Were there any dealbreakers?"

**Shared (both paths):**
- "How was the location/venue — was the resy good?"
- Once the user has been on multiple dates, **pairwise comparisons** are introduced to calibrate preferences

### Step 6: Match Result

After both users have submitted feedback, a notification delivers the result:

**Mutual Yes — It's a match:**
> "You both said Yes!"

The app shows both profiles together, surfaces a personalized insight (e.g., "Karen loved how passionate you are about sailing"), and **auto-pauses Known** to give the pair space to connect.

**One-sided — No match:**
> "Unfortunately Karen didn't feel the same way!"

The user is returned to the home screen with their session marked as complete.

### Step 7: Post-Match

After a mutual match, Known pauses automatically. When the user is ready to start dating again, they tap **"Unpause Known"** to re-enter the matching pool.

---

## Flow Diagram

```
Date happens (evening)
        |
        v
Push Notification (next morning, 7-9 AM)
"Would you meet Karen again?"
        |
        v
  Intro Screen ──── Yes/No Decision
        |                    |
    ┌───┘                    └───┐
    v                            v
"So happy for you,         "How can we do
 let's debrief!"            better next time?"
    |                            |
    ├── Give us feedback ────────┤
    |                            |
    v                            v
    └────── Voice Debrief Call ──┘
            (5 min, AI-guided)
            Topics: Venue → First Impressions
                    → Personality → Reflections
                    |
                    v
            Feedback Submitted
                    |
        ┌───────────┴───────────┐
        v                       v
  Both said Yes           One-sided
  "You both said Yes!"    "Unfortunately Karen
   + Auto-pause Known      didn't feel the same way"
        |
        v
  Unpause Known (when ready)
```

---

## Architecture

### Tech Stack

| Layer | Technology |
|-------|-----------|
| **Mobile App** | React Native + Expo 55 |
| **Language** | TypeScript (strict mode) |
| **Navigation** | React Navigation (native stack) |
| **Animation** | React Native Reanimated 4 |
| **Haptics** | Expo Haptics |
| **Voice Infra** | LiveKit (planned) |
| **UI Style** | Dark glassmorphism, custom serif + sans-serif fonts |

### Data Model

#### Session

```typescript
type Session = {
  id: string;
  name: string;           // Date partner name
  location: string;       // Venue
  date: string;           // Date/time
  feedbackGiven: boolean;  // Whether feedback is complete
  avatarUrl: string;
  backgroundUrl: string;
};
```

#### Date Feedback (planned)

```
date_feedback {
  go_again: bool                  // Would meet again?
  qa_pairs: (str, str)[]          // Question-answer pairs from debrief
  meta_feed: str                  // Meta feedback on the call itself
  agent_meta: {
    model: str                    // AI model used
    vo_a_model: str               // Voice model used
  }
  audio_file: s3_object           // Recorded debrief audio
}
```

#### Agent Context

The AI debrief agent receives context from multiple sources:

- **Date context** — venue, time, date details
- **Onboarding context** — user profile and preferences
- **User data** — bio, interests
- **Match data** — partner bio, matchmaking reasoning

Changes tracked across the system:
- User changes (profile updates)
- Match changes (new matches, status)
- Date changes (feedback, outcomes)

### Voice Infrastructure (LiveKit)

Each debrief call maps to a LiveKit **Room**:

```
Room naming: feedback:{userId}:{dateId}:{timestamp}
```

| Known Concept | LiveKit Entity |
|---------------|---------------|
| Feedback session | Room |
| User giving feedback | Participant (identity = user ID) |
| AI interviewer | Hidden participant / LiveKit Agent |
| Voice stream | Microphone track (audio-only) |
| Session context | Room metadata (server-set) |
| Recording | Egress |
| Session complete | `room_finished` webhook |

---

## Project Structure

```
known-demo/
├── App.tsx                     # Root navigation stack
├── src/
│   ├── theme.ts                # Design tokens (colors, spacing, typography)
│   ├── types.ts                # Navigation type definitions
│   ├── data.ts                 # Mock session data
│   ├── screens/
│   │   ├── HomeScreen.tsx      # Session list with feedback status
│   │   ├── IntroScreen.tsx     # Yes/No decision screen
│   │   ├── DebriefPrimerScreen.tsx  # Pre-call context screen
│   │   ├── CallScreen.tsx      # Voice debrief with topic checklist
│   │   └── PostCallScreen.tsx  # Confirmation screen
│   └── components/
│       ├── Avatar.tsx          # Profile image with yes/no badge
│       ├── GlassButton.tsx     # Primary CTA (glassmorphism + haptics)
│       ├── TopicChecklist.tsx   # Animated topic progress tracker
│       ├── Timer.tsx           # Call duration display
│       ├── ScreenBackground.tsx # Image + blur + gradient overlay
│       ├── DateMetadata.tsx    # Date + location display
│       ├── Marquee.tsx         # Auto-scrolling "DEBRIEFING" banner
│       ├── Heading.tsx         # Semantic heading component
│       └── BrandMark.tsx       # "known" logo text
├── docs/
│   ├── date-feedback-feature.md    # Feature specification
│   └── livekit-data-model.md       # LiveKit integration architecture
└── assets/
    └── fonts/                  # Rhymes (serif) + Switzer (sans-serif)
```

---

## Getting Started

```bash
# Install dependencies
pnpm install

# Start the Expo dev server
npx expo start

# Run on iOS simulator
npx expo run:ios

# Run on Android emulator
npx expo run:android
```

---

## Status

This is an active prototype on the `tobias/design-iteration` branch. The mobile UI flow is implemented with mock data. LiveKit voice integration and backend APIs are planned next.
