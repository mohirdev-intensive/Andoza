# Changelog

Notable changes to this project. Newest first. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), versions: [SemVer](https://semver.org/).

## 2026-12-25 — Apply the Community designs and add profile management

### Added

- Manage community posts, idea rooms, and organisation contests from the profile.
- Publish a contest from a manual draft with a deadline, prize, and judging split.

### Changed

- Apply the streamlined layouts to the feed, rooms, contests, and news.
- Show recommended designers’ published work inline and display multiple post images in a carousel.

## 2026-12-25 — Checkpoint the designer dashboard and manual portfolio uploads

### Added

- Add a manual image upload and metadata editing flow for designer portfolio work.
- Add an unread-only message view and a direct link from a dashboard update to the designer's application.

### Changed

- Focus the designer Home dashboard on the latest draft, portfolio, and notifications, and open it after profile setup by default.
- Route sign-in through profile setup when no destination is specified and add a More menu to the designer mobile navigation.
- Show new offers in the dedicated Offers section.

## 2026-12-25 — Simplify the Home and Studio header for the upcoming release

### Changed

- Remove the shared header search from the signed-in Home dashboard and Studio pages.

### Fixed

- Keep Community navigation links within the viewport on narrow screens.

## 2026-12-24 — Switch AI providers for the upcoming release

### Changed

- Use Google Gemini 3.5 Flash-Lite for translation and analysis and Replicate Nano Banana 2 for Studio image generation.

## 2026-12-22 — Include application code in Andoza clones (0.2.1)

### Fixed

- Track the application and its assets directly in Andoza so one clone includes the source, tests, and migrations.

## 2026-12-21 — Studio sketch and static render milestone (0.2.0)

### Fixed

- Share one sketch save between autosave, mode switching, and rendering so the result uses the saved sketch version.
- Preserve AI view across editor refresh and browser reload so a saved render remains visible.

### Added

- Verify drawing a new sketch, rendering during autosave, and reopening the saved render in the browser.

## 2026-12-21 — Catalog search and direct chat milestone (0.1.0)

### Fixed

- Recognize common Uzbek apostrophe forms in catalog search terms and city names.
- Apply portfolio and profile filters to designer results before ranking and showing supporting work.
- Keep older search responses from replacing the currently requested catalog results.

### Added

- Verify the business catalog, designer portfolio, and two-way chat flow in one browser test.

<!--
Every release (end of a stage) gets one entry. The version in parentheses equals the VERSION file.

## YYYY-MM-DD — Short description (X.Y.Z)
Source: <who asked>, <date> (<their words or the reason>)

### Added
- One item per bullet; the first line stands alone.
### Changed
### Fixed
### Removed

Then: git tag -a vX.Y.Z -m "Short description" && git push --tags
-->
