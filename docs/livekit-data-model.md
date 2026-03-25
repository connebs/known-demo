# LiveKit Data Model Analysis for Known

## Context

Known is a voice-powered post-date feedback app. Before designing our own data model, we need to understand how LiveKit structures its data so we can align with it rather than fight it. This document maps out LiveKit's entity model, state management, and data exchange patterns to inform Known's data architecture.

---

## LiveKit Entity Model

### Room

The top-level container. A room is a session where participants connect.

| Field | Type | Notes |
|-------|------|-------|
| `sid` | string | Server-generated unique ID |
| `name` | string | Developer-assigned name (used to join) |
| `metadata` | string | Opaque app-specific data, 64 KiB max. **Server-set only.** |
| `max_participants` | uint32 | 0 = unlimited |
| `empty_timeout` | uint32 | Seconds before auto-close when empty |
| `departure_timeout` | uint32 | Seconds room stays open after last participant leaves |
| `creation_time` | int64 | Unix timestamp |
| `num_participants` | uint32 | Current count (excludes hidden participants) |
| `active_recording` | bool | Whether a recorder/egress is active |

**Key insight for Known:** Room metadata is the place to store session-level context (e.g., date details, feedback prompt, session config). It's set server-side only and broadcast to all participants.

### Participant (ParticipantInfo)

An entity in a room — could be a user, AI agent, or SIP caller.

| Field | Type | Notes |
|-------|------|-------|
| `sid` | string | Server-generated ID |
| `identity` | string | Developer-assigned unique ID (set in access token) |
| `name` | string | Display name (set in access token) |
| `state` | enum | `JOINING` → `JOINED` → `ACTIVE` → `DISCONNECTED` |
| `metadata` | string | Single string, 64 KiB max |
| `attributes` | map<string, string> | Key-value store, 64 KiB combined max |
| `tracks` | TrackInfo[] | Published media streams |
| `joined_at` | int64 | Unix timestamp |
| `permission` | ParticipantPermission | What they can do |
| `is_publisher` | bool | Whether they've published any tracks |

**Metadata vs Attributes:**
- `metadata` = single blob, replacing it sends the whole thing
- `attributes` = key-value map, can update individual keys without resending others
- Both require `canUpdateOwnMetadata` permission to self-modify
- Both are **low-frequency only** (not more than once per few seconds) — use data packets for fast updates

**Key insight for Known:** Participant identity should map to our user ID. Attributes are good for per-user state (e.g., `{ "role": "dater", "dateId": "abc123" }`). Metadata could hold richer profile info.

### Participant Permissions

| Permission | Description |
|-----------|-------------|
| `can_subscribe` | Can receive other participants' tracks |
| `can_publish` | Can send tracks |
| `can_publish_data` | Can send data packets |
| `can_publish_sources` | Whitelist of allowed track sources (e.g., microphone only) |
| `can_update_metadata` | Can modify own metadata/attributes |
| `hidden` | Invisible to other participants |
| `can_subscribe_metrics` | Can access quality metrics |

**Key insight for Known:** For voice feedback, set `can_publish_sources: [MICROPHONE]` to prevent video. Use `hidden: true` for AI agents or observers that shouldn't appear in the participant list.

### Track (TrackInfo)

A media stream published by a participant.

| Field | Type | Notes |
|-------|------|-------|
| `sid` | string | Server-generated ID |
| `type` | enum | `AUDIO` or `VIDEO` |
| `source` | enum | `CAMERA`, `MICROPHONE`, `SCREEN_SHARE`, `SCREEN_SHARE_AUDIO` |
| `name` | string | Publisher-assigned label |
| `mime_type` | string | Codec (e.g., `audio/opus`) |
| `muted` | bool | Whether currently muted |
| `disable_dtx` | bool | Discontinuous transmission (silence suppression) |

**Two-layer model:** `TrackPublication` = metadata registered with the server (always available). `Track` = the actual media stream (only available when subscribed).

**Key insight for Known:** Voice-only means we only deal with `MICROPHONE` source tracks. The muted state is managed at the track level, which maps to our existing mute button.

---

## Data Exchange Mechanisms

LiveKit provides 5 ways to send data between participants:

| Mechanism | Use Case | Direction | Reliability |
|-----------|----------|-----------|-------------|
| **Text Streams** | Chat, LLM responses, chunked text | Any participant → any | Reliable, auto-chunked |
| **Byte Streams** | Files, images, binary data | Any → any | Reliable, progress tracking |
| **RPCs** | Request/response patterns, tool calls | Participant → participant | Reliable, awaitable |
| **Data Packets** | High-frequency updates, custom protocols | Any → any | Reliable or lossy mode |
| **State Sync** | Participant attributes + room metadata | Automatic | Reliable, persisted |

**Key insight for Known:**
- **RPCs** are ideal if Known has an AI agent in the room — the agent can call methods on the client or vice versa
- **Text Streams** for real-time transcription or AI responses during the call
- **State Sync** (attributes/metadata) for session context that new joiners need immediately

---

## Lifecycle & Events

### Room Lifecycle
```
room_started (first participant joins)
  → participant_joined (each new participant)
  → track_published (each new track)
  → track_unpublished
  → participant_left
room_finished (empty + timeout expired, or explicitly closed)
```

### Participant State Machine
```
JOINING → JOINED → ACTIVE → DISCONNECTED
```

### Webhook Events
| Event | Trigger | Payload |
|-------|---------|---------|
| `room_started` | First participant joins | Room |
| `room_finished` | Room closes | Room |
| `participant_joined` | Participant becomes active | Room + Participant |
| `participant_left` | Participant fully disconnected | Room + Participant |
| `track_published` | New track added | Room + Participant + Track |
| `track_unpublished` | Track removed | Room + Participant + Track |

**Key insight for Known:** Webhooks are how the backend knows a feedback session started/ended. `room_finished` is the trigger to process the recording and generate feedback summaries.

---

## Mapping to Known's Domain

| Known Concept | LiveKit Mapping |
|---------------|-----------------|
| Feedback session | Room (1 room per feedback call) |
| User giving feedback | Participant with `identity` = user ID |
| AI interviewer (if any) | Hidden participant or LiveKit Agent |
| Voice stream | Microphone track (audio only) |
| Session context (date details) | Room metadata (set server-side at room creation) |
| User profile/role | Participant attributes (`role`, `dateId`, etc.) |
| Session recording | Egress (LiveKit's built-in recording) |
| Session complete event | `room_finished` webhook |
| Real-time transcription | Text streams from an agent, or LiveKit's transcription egress |

### Suggested Room Naming Convention
```
feedback:{userId}:{dateId}:{timestamp}
```
This makes rooms queryable and debuggable via the Room Service API.

### Suggested Token Claims
When generating access tokens server-side:
```json
{
  "identity": "user_abc123",
  "name": "Connor",
  "room": "feedback:user_abc123:date_xyz:1711324800",
  "metadata": "{\"dateId\":\"date_xyz\"}",
  "attributes": { "role": "dater" },
  "grants": {
    "canPublish": true,
    "canSubscribe": true,
    "canPublishSources": ["MICROPHONE"],
    "canUpdateOwnMetadata": false
  }
}
```

### Suggested Room Metadata
Set at room creation via server API:
```json
{
  "dateId": "date_xyz",
  "dateName": "Alex",
  "dateLocation": "Bar Primi",
  "dateTime": "2026-03-25T20:00:00Z",
  "feedbackPrompt": "Tell us about your experience"
}
```

---

## Sources
- [Rooms, participants, and tracks overview](https://docs.livekit.io/intro/basics/rooms-participants-tracks/)
- [Participant attributes and metadata](https://docs.livekit.io/transport/data/state/participant-attributes/)
- [Room metadata](https://docs.livekit.io/transport/data/state/room-metadata/)
- [Room service API](https://docs.livekit.io/reference/server/server-apis/)
- [Webhooks & events](https://docs.livekit.io/intro/basics/rooms-participants-tracks/webhooks-events/)
- [Data overview](https://docs.livekit.io/transport/data/)
