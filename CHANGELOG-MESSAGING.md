# Messaging and readability update

- Added Messages and Contacts shortcuts directly beneath Dashboard in the sidebar and as dashboard quick-action cards.
- Refreshed the Messages screen into a responsive, WhatsApp-inspired private chat layout with conversation search, clearer message bubbles, and a generated legal-office / justice-scales background.
- Improved contrast across navigation, helper text, page descriptions, cards, and chat metadata while retaining the existing visual palette. Dark mode receives matching contrast adjustments.
- Added audio and video attachments to one-to-one chats, including inline playback controls and authenticated download actions.
- Reuses the existing `documents` and `document_shares` records so attachments are owned by the sender and shared only with the other participant in that conversation.
- Added `MAX_MEDIA_UPLOAD_MB` (default 50 MB) to configure the per-file audio/video upload limit.
- Bumped the service-worker cache and added the optimized WebP legal background asset to the app shell.

## Deployment note

In production, the sender needs a connected Google Drive account for audio/video storage, unless the server operator has deliberately configured local file storage on persistent storage. The upload endpoint uses the same storage policy as existing document uploads. The recipient downloads shared media through the authenticated document-download endpoint.
