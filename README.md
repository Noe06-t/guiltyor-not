# Guilty or Not

A daily courtroom game for Reddit. Every day, a new case is presented: the
plaintiff makes their accusation, the defense responds, and you — the
judge — render a verdict. **Guilty** or **Not guilty**. There's no right
answer; the goal is to spark debate.

Built with [Devvit Web](https://developers.reddit.com/docs) for the
**Reddit Game of the Day 2026** hackathon.

## How it works

1. **Enter the courtroom.** Tap to begin; the camera "arrives" at the
   judge's bench.
2. **Hear the case.** The clerk reads the facts, then the plaintiff's
   lawyer pleads, then the defense responds. Each view is paired with its
   own courtroom shot and a short line of dialogue.
3. **Render your verdict.** Two buttons: **Guilty** or **Not guilty**. The
   gavel slams, the crowd reacts.
4. **See the reveal.** The result screen shows what percentage of judges
   ruled the same way as you, your current daily streak, and your judge
   profile (People's Judge, Free Spirit, Harsh Judge, or Lenient Judge —
   based on how your verdicts compare to the community).
5. **Join the debate.** Write your reasoning and post it to the comments
   under the day's post — that's where the real argument happens.
6. **Come back tomorrow** for a new case.

A new case is available every day. The previous day's final community
verdict and the top comment ("best argument of the day") are recapped in
a new post automatically.

## Community-submitted cases

Players can submit their own case (facts + both sides' arguments) from
the result screen. Submissions go into a moderation queue; once a
moderator approves one, it's scheduled as a future Case of the Day,
credited to its author exactly as they wrote it.

## Multi-language

The game is available in English, French, Spanish, and Portuguese — both
the interface and all built-in cases are fully translated. English is
the default; players can switch language anytime with the button in the
top-right corner, and their choice is remembered.

## Tech stack

- **Frontend:** TypeScript, Vite, served as a Devvit Web interactive post
  (a splash/inline view and an expanded game view)
- **Backend:** Node.js, [Hono](https://hono.dev/), running in Devvit's
  serverless environment
- **Storage:** Redis (via `@devvit/web/server`) for votes, streaks,
  leaderboards, the submission queue, and case scheduling
- **Reddit integration:** verdicts are posted as comments on the day's
  post; a scheduled daily task publishes the previous day's recap as a
  new post with the community's final verdict and top comment

## Moderator tools

From the subreddit's mod menu:

- **Create a new post** — publishes the current day's case as an
  interactive post.
- **Passer au jour suivant (Guilty)** — advances the day index, for
  testing multiple days quickly.
- **Publier le récap du jour (Guilty)** — manually triggers the daily
  recap post (also runs automatically once a day).

## Running locally

```bash
npm install
npm run dev       # devvit playtest
```

Other scripts:

```bash
npm run test:types   # tsc --build
npm run lint         # eslint
npm run test:unit    # unit tests
npm run deploy       # type-check + lint + devvit upload
```
