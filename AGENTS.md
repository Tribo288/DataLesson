- khi tạo giao diện front-end, sử dụng các màu sắc sau: #FABF00 #F6FA00 #FADB00 #FAA000 #8EFA00 #FAE653, có thể thêm các màu sắc khác, nhưng phải tuân thủ quy tắc về màu sắc (màu chủ đạo, màu bổ trợ)

# Asset & Gamification Guidelines

## Tech Stack
- Frontend: Next.js (App Router) + React (.tsx) + Tailwind CSS
- Assets live in `public/assets/`

## Naming & Structure Rules
- Lowercase, English only, `kebab-case`, no spaces.
- Folder structure:
  - `public/assets/mascot/` (`mascot-idle.webp`, `mascot-happy.webp`, `mascot-sad.webp`, `mascot-thinking.webp`, `mascot-streak.webp`, `mascot-wave.webp`, `mascot-avatar.webp`)
  - `public/assets/house/levels/` (`house-lv1.webp` .. `house-lv5.webp`)
  - `public/assets/map/` (`node-locked.svg`, `node-active.svg`, `node-completed.svg`, `node-chest.svg`)
  - `public/assets/icons/` (`coin.svg`, `xp-star.svg`, `streak-flame.svg`, `heart.svg`)
  - `public/assets/badges/` (`badge-starter.svg`, `badge-streak-7.svg`, `badge-house-max.svg`)

## Visual Style Guide (Strictly keep consistent)
- Art style: 2D flat vector cartoon, cute chibi proportions, thick soft dark outlines, Duolingo-inspired friendly vibe, hình con mèo đội nón lá Việt Nam.
- Color palette: #FABF00 #F6FA00 #FADB00 #FAA000 #8EFA00 #FAE653, có thể thêm các màu sắc khác, nhưng phải tuân thủ quy tắc về màu sắc (màu chủ đạo, màu bổ trợ)
- Background: Transparent for mascot/icons/badges; clean soft sky/grass pastel for house levels.
-Mô hình nhà dùng các hình ảnh liên quan đến Việt Nam
- NO text rendered inside any generated image.
assets/
    ├── mascot/
    │   ├── mascot-idle.webp
    │   ├── mascot-happy.webp
    │   ├── mascot-sad.webp
    │   ├── mascot-thinking.webp
    │   ├── mascot-streak.webp
    │   ├── mascot-wave.webp
    │   └── mascot-avatar.webp
    │
    ├── house/
    │   ├── levels/
    │   │   ├── house-lv1.webp
    │   │   ├── house-lv2.webp
    │   │   ├── house-lv3.webp
    │   │   ├── house-lv4.webp
    │   │   └── house-lv5.webp
    │   └── items/                # (Tùy chọn khi làm shop đồ nội thất)
    │       ├── item-desk.webp
    │       ├── item-plant.webp
    │       └── item-lamp.webp
    │
    ├── map/
    │   ├── node-locked.svg
    │   ├── node-active.svg
    │   ├── node-completed.svg
    │   ├── node-chest.svg
    │   └── map-bg.webp
    │
    ├── icons/
    │   ├── coin.svg
    │   ├── xp-star.svg
    │   ├── streak-flame.svg
    │   └── heart.svg
    │
    ├── badges/
    │   ├── badge-starter.svg
    │   ├── badge-streak-7.svg
    │   └── badge-house-max.svg
    │
    ├── lottie/                   # Nếu có animation JSON (tùy chọn)
    │   ├── confetti.json
    │   └── mascot-wave.json
    │
    └── audio/
        ├── correct.mp3
        ├── wrong.mp3
        ├── level-up.mp3
        └── upgrade.mp3