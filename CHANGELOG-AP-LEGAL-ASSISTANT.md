# AP Legal Assistant update

- Reworked the AP Chat page into a task-focused AP Legal Assistant workspace.
- Added quick-start actions for legal research planning, document drafting, document explanation, case organization, and translation/simplification.
- Improved chat typography, contrast, spacing, and mobile layout for senior users.
- Added conversation history to provider requests so AP can respond with recent chat context.
- Strengthened the assistant's legal-safety instructions: do not invent legal authorities, ask for jurisdiction/facts, distinguish assumptions, encourage official-source verification, and preserve advocate review.
- Bumped the service-worker cache version so deployed browsers fetch the updated interface.

## Provider requirement
AP Legal Assistant currently uses the OpenAI or Gemini provider configured by each user in Settings (bring your own API key). It is not a bundled/free AI service. Legal database retrieval, automatic document attachment analysis, and actions that create/update cases or calendar entries are not implemented by this update; the assistant must not claim to have performed those actions.
