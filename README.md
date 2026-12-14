# AREA 51 GAMES — V2.0

A responsive, Apple-inspired dark glassmorphism multiplayer arcade. Built with plain HTML, CSS, JavaScript and Node.js 22+, with no third-party runtime dependencies.

| Game | Players | Rules |
| --- | --- | --- |
| Tic Tac Toe | 2 | Get three in a row. |
| Connect Four | 2 | Drop discs; connect four in any direction. |
| Rock Paper Scissors | 2 | Highest score after simultaneous rounds wins. |
| Reaction Rush | 2–6 | Tap only after green; fastest valid server arrival wins each round. |
| Trivia Clash | 2–6 | Free-text questions with aliases; each correct player earns a point. |
| Word Blitz | 2–6 | First correct unscramble wins each round. |
| Math Mayhem | 2–6 | Random equations; first correct answer wins. |
| Number Hunt | 2–6 | Guess 1–100, with private higher/lower hints. |
| Code Breaker | 2–6 | Crack four digits using exact/misplaced hints. |
| Typing Race | 2–6 | First exact transcription of a generated sentence wins. |
| Memory Matrix | 2–6 | Memorize digits for five seconds; one attempt per player. |
| Riddle Rush | 2–6 | Type guesses; first accepted solution wins. |
| Creative Clash | 2–6 | Original text responses; peer votes with 3+ players, participation points with 2. |
| Truth or Dare | 2–6 | Choose a safe prompt or skip; participation scoring. |

Round-based rooms support 3, 5, 10, 20 or endless rounds. The host can stop a match. Board games end normally on a win or draw. Trivia, word, riddle and party banks reshuffle after exhaustion; generated challenges can repeat by chance. Answers are typed rather than selected; factual games use accepted answers and aliases (not AI semantic grading). Number/code/word/trivia/math/riddle/typing guesses may be retried within the round timer, unless already correct or the round ends. Free responses allow up to 500 characters. Memory Matrix has one attempt per round. No API key or paid service is required.

## Upgrade your existing Render deployment (no IDE required)

1. Download and extract the V2 ZIP. Keep a copy of your existing GitHub repository for backup.
2. In the **existing** GitHub repository connected to Render, select **Add file → Upload files**.
3. Drag the contents of the extracted `area-51-games` folder into the upload area, including `docs`, `test`, and the new root `content.js`. Do not upload the parent folder or ZIP. Verify the displayed paths. If browser folder upload does not include `.github`, the old workflow is compatible.
4. Commit directly to the connected branch (usually `main`), or merge a pull request to it. Preserve any custom `docs/config.js` if you also use GitHub Pages; the included empty API URL is correct for same-origin Render.
5. Render should automatically deploy if auto-deploy is enabled. Otherwise open the existing service and choose **Manual Deploy → Deploy latest commit**. Keep `npm ci` and `npm start` unchanged.
6. After deploy succeeds, refresh your existing Render website (Ctrl+F5), verify 14 cards, then test with two browser sessions. Existing URL stays the same because you update the same service. In-memory rooms reset during deploy.


Public and private rooms, guest nicknames, host controls, live chat, room-scoped scores, rematches and temporary reconnection are included. No account registration or paid API required.

## Run locally (Windows, macOS, Linux)

1. Install Node.js 22 or newer from https://nodejs.org/.
2. Extract the ZIP and open a terminal in the `area-51-games` folder (containing `package.json`).
3. Run `npm start`.
4. Open http://localhost:3000. Create a room, then open a private browser window and join with its code. On another device on the same Wi-Fi, use `http://YOUR-COMPUTER-LAN-IP:3000` and allow the port through your firewall if necessary. Do not expose your local server directly to the internet.

Run `npm test` to test the game engines and live server flow. `npm ci` is optional because there are no dependencies.

## Publish to GitHub

Create a new public GitHub repository named `area-51-games`. Upload the **contents** of this folder, not the ZIP itself. Or use Git:

```sh
git init
git add .
git commit -m "Launch AREA 51 GAMES"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/area-51-games.git
git push -u origin main
```

### Recommended: deploy the full site on Render

GitHub stores the source; GitHub Pages alone cannot execute a Node.js backend. Deploy the full app as a single Node web service instead:

1. Create an account at https://render.com/ and select **New → Web Service**.
2. Connect the GitHub repository. Select Node as runtime and `main` as branch.
3. Build command: `npm ci`. Start command: `npm start`.
4. Choose a plan (check current pricing). The service reads `PORT` automatically. Use a single instance because rooms are held in memory.
5. Open the HTTPS URL assigned by Render and share it with friends. Frontend and backend are served together. A sleeping/free service may take time to wake or lose rooms on restart.

Docs: https://render.com/docs/web-services

### Optional: use a github.io address for the front end

1. Deploy Node on Render as above.
2. Edit `docs/config.js` in your GitHub repository. Set the actual deployed HTTPS backend origin:

```js
window.AREA51_CONFIG = { API_URL: 'https://YOUR-ACTUAL-SERVICE.onrender.com' };
```

3. Open GitHub repository **Settings → Pages → Build and deployment → Deploy from a branch**. Pick `main` and `/docs`, then Save.
4. Open the Pages URL shown by GitHub, usually `https://YOUR_USERNAME.github.io/area-51-games/`. Both players must use the same backend. For a quick override, use the gear icon in the website header.

Docs: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages

## Architecture and limitations

- `docs/`: responsive front end, served unchanged by Node and GitHub Pages.
- `server.js`: HTTP static server, room/session management, server-sent events (SSE), JSON move/chat APIs and timers. Live room directory refreshes every eight seconds; in-room events are pushed immediately.
- `games.js`: server-authoritative move validation, secret answers, scores and win logic.
- `test/`: Node automated tests. GitHub Actions runs them on pushes and pull requests.
- Room/session data is in memory: rooms and wins reset on restart or redeploy. Disconnected players are removed after roughly two minutes, ending an active match and returning remaining players to the lobby. Tied matches do not increase win counts.
- Guest nicknames are not verified identities. Private codes restrict discovery but are shareable, not password protection. Session tokens are random and must be treated as secrets; production operators should redact query strings from access logs because native EventSource uses a token query parameter. HTTPS is required for public use.
- Basic request limits, safe text rendering and server-side rule checks are included. Before large-scale public launch, add persistent storage, stronger identity/rate limits, moderation/reporting, metrics, and shared state for multiple instances. Reaction Rush is network-latency-sensitive, not esports-grade timing.
- No payment, wagering or gambling mechanics.
