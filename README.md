# font feels

Describe a vibe, get three Google Font pairings with a live preview and a copy-ready `@import`.

![font feels showing two pairings for the vibe "retro"](./docs/screenshot.png)

The screenshot uses a sample reply so it can be captured without an API key. With a key, Claude writes the pairings.

## What it does

- Pick a mood (Elegant, Playful, Bold, Minimal, Retro, Futuristic) or type your own vibe
- Claude suggests three pairings, each with a heading font, a body font and a one-line reason
- Every pairing renders live in an editorial layout, with fonts loaded straight from Google Fonts
- One click copies the CSS `@import`

## Run it

It needs a server for the Anthropic call, so there is no hosted demo. Your key stays on your machine.

```bash
npm install
cp .env.example .env.local
```

Put your [Anthropic API key](https://console.anthropic.com/) in `.env.local`, then:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Set `ANTHROPIC_MODEL` in `.env.local` to use a different Claude model than the default (`claude-sonnet-5-5`).

```bash
npm test
npm run lint
npm run build
```

## How it works

`src/app/api/suggest/route.ts` asks Claude for strict JSON. `src/lib/parse-pairings.ts` pulls the JSON out of the reply (code fences included) and rejects anything that is not a non-empty list of well-formed pairings, so a bad reply shows an error instead of a broken page.

## What I would do next

Check each suggested name against the real Google Fonts catalogue, because the model can invent a font that does not exist.

## License

MIT
