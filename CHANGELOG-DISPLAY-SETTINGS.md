# Display Settings update

## What changed

- Preserved the existing AP Legal Space appearance as the default **Classic** design.
- Added four selectable workspace design presets: Classic, Executive, Warm, and High Contrast.
- Added three font sizes: Standard, Large, and Extra large. Large remains the default so the existing readability setting is retained.
- Added four card styles: Classic, Rounded, Outlined, and Flat.
- Kept Light/Dark/System appearance, start page, compact layout, and reduced-motion controls in the same Display Settings area.
- Added a Restore original design action.

## How preferences are stored

These are per-browser/device display preferences stored in localStorage. They do not alter other users' settings or account records. The default values are Classic design, Classic cards, and Large text.

## Deployment

Replace the existing project files with this ZIP's `aplegal` folder contents, then commit and push to the existing GitHub repository. Railway should deploy the new version from the connected repository.
