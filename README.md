@'
# Angular Project

Conference management web app built with Angular 21 (ESPRIT, 2026-2027).

## Features
- Page structured in independent components (header, menu, profile, friends, notifications, footer)
- List of upcoming conferences with search by title
- Pipes (uppercase, date) and conditional button colors (green, orange, red) depending on remaining places
- Registration from the list or from the details panel
- Parent/child communication between `Home` and `ConferenceDetails` (`input()` and `output()`)

## Run locally
```bash
npm install
ng serve
```
Then open http://localhost:4200/
'@ | Set-Content README.md -Encoding utf8