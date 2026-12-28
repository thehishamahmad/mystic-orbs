# Mystic Orbs: Cosmic Evolution

A one-finger cosmic marble shooter for phone and desktop browsers. Match three orbs, set off the Mystic Orbs and beat the black hole.

**Version:** 2.2.0

- 24 levels in four worlds
- Four difficulties: Casual, Standard, Hard and Extreme, each with its own progress
- Seven Mystic Orbs and four power buttons
- Original electronic soundtrack
- Separate music and effects volume, and three graphics levels
- Works offline once installed

## Install

1. Open the game over `https://` and wait a few seconds.
2. **Android or desktop Chrome:** choose **Install app**. **iPhone Safari:** choose **Share**, then **Add to Home Screen**.
3. Open it from the new icon. It then also works in airplane mode.

## Controls

| Action | Touch or mouse | Keyboard |
|---|---|---|
| Shoot | Tap a target, or drag to aim and release | None |
| Discard an orb | Fire into empty space | None |
| Swap orbs | Tap the cannon or the next orb | Space |
| Change dock | Tap another dock | 1, 2, 3 |
| Power buttons | Tap Gravity, Time warp, Bomb or Wormhole | Q, W, E, R |
| Pause | Tap the pause button | P or Esc |

## Saved progress

Progress and settings stay in your browser. Nothing is sent anywhere, and there is no account. Clearing the site's data erases them. Progress does not move between web addresses, browsers or devices.

## Files

| File | Purpose |
|---|---|
| `index.html` | The game |
| `audio/music.js` | The soundtrack |
| `manifest.webmanifest`, `icons/`, `favicon.ico` | App name, colours and icons |
| `sw.js` | Offline cache |
| `licenses/` | Font licences |

There is no build step, and the game loads nothing from other websites. To run it locally, use `python3 -m http.server 8000` in this folder and open `http://localhost:8000/`.

When any file changes, also change `VERSION` in `sw.js`. Players get the new version after they close every open copy of the game.

## Rights and credits

See [NOTICE.md](NOTICE.md).
