# Manual acceptance checklist

## Account / isolation
- [ ] Create two separate lawyer accounts.
- [ ] Sign out/in and confirm correct profile is displayed.
- [ ] Create a client under Lawyer A; confirm Lawyer B cannot list/read/edit it.
- [ ] Change password and verify old password fails.

## Cases / files
- [ ] Create client, then case linked to that client.
- [ ] Edit case status and hearing date.
- [ ] Upload a small PDF in local development mode and download it.
- [ ] Connect Lawyer A's Google Drive; upload a PDF and verify `My Drive/AP Legal Space/...`.
- [ ] Connect Lawyer B's different Google account; upload a file and verify it is stored in Lawyer B's Drive, not A's.
- [ ] Share a document to a registered contact; confirm recipient can see/download it.
- [ ] Disconnect/reconnect Drive and test access.

## Daily work
- [ ] Create task, mark complete and delete.
- [ ] Create hearing/meeting and remove it.
- [ ] Add contact by registered email.
- [ ] Start conversation, send messages and test refresh on two browsers.
- [ ] Save own Gemini/OpenAI API key in Settings, send an AP Chat message, remove the key.
- [ ] Export data ZIP and inspect the JSON export.

## Devices / deployment
- [ ] Host Node backend behind HTTPS with persistent DB.
- [ ] Sign in from desktop and phone using same backend URL.
- [ ] Create record on desktop; refresh mobile and confirm it appears.
- [ ] Create record on mobile; refresh desktop and confirm it appears.
- [ ] Build and sign Android APK; install on a test device.
- [ ] Add signed APK to `public/downloads/ap-legal-space.apk`; verify Download Center shows true size/version.
- [ ] Verify backups restore correctly before production.


## Messaging and media checks

- [ ] Dashboard shows Messages and Contacts shortcuts.
- [ ] Sidebar shows Messages and Contacts directly under Dashboard.
- [ ] Add a registered AP Legal Space user as a contact.
- [ ] Start a private one-to-one chat and send/receive text.
- [ ] Search conversations by contact name.
- [ ] Send an MP3/M4A/WAV audio file and verify the recipient can play or download it.
- [ ] Send an MP4/MOV/WebM video file and verify the recipient can play or download it.
- [ ] Confirm an account that is not in the conversation cannot download its attachment.
- [ ] Confirm uploads over `MAX_MEDIA_UPLOAD_MB` are rejected with a clear message.
- [ ] Check chat background and text contrast on desktop, Android 4G and Android 5G devices.
