# Backdrop theme template

A starting point for a [Backdrop](https://backdrop.dev) theme: an animated scene behind the session window in
Claude Desktop. It holds one small sample scene, a soft glow and slow mist in ordered dither, and the code that
turns it on and off with its own command. It already passes `claude plugin validate` and Backdrop's checks.

The full guide, with the rules and how review works, is
[Creating a theme](https://github.com/getmote/backdrop/blob/main/docs/creating-a-theme.md).

![The sample scene](preview.png)

## What is here

| File | What it is |
| --- | --- |
| `.claude-plugin/plugin.json` | The plugin's name, version and description. |
| `hooks/hooks.json` | Points Claude Code at the hooks module. Leave it as it is. |
| `hooks/register.tsx` | Registers `/my-theme`, keeps the on or off choice, sets the backdrop and draws the scene. |
| `hooks/scene.ts` | The picture: one SVG string, animated by the CSS in its own `<style>`. |
| `preview.png` | 1600x1000 picture of the scene for the gallery and review. |
| `LICENSE` | MIT. Put your own name in it, or pick another licence. |

## 1. Make it yours

Community themes use this template's code as it is. CI rebuilds your theme from the template with your values and
fails on any other difference, so change only these values: the id, the title, the `ALT` text, the description,
author and version in `plugin.json`, the three glass numbers, and the scene. Everything else stays byte for byte.
The quickest way is Export as theme in [Backdrop Studio](https://backdrop.dev), which fills them in for you.

Pick a theme id: 2 to 40 lowercase letters, digits or dashes, such as `night-train`. It is the plugin's name, the
command people type, and the name of your entry in the Backdrop registry. Claude Code refuses names that start
with `claude-`, `anthropic-`, `anthropics-` or `cc-plugin-`, so pick another.

Then change `my-theme` to your id in every one of these places:

- [ ] `.claude-plugin/plugin.json`: `name`. Also set `description` and `author`.
- [ ] `hooks/register.tsx`: the two comment lines at the top that name `/my-theme`.
- [ ] `hooks/register.tsx`: `const ID = 'my-theme'` and `const TITLE = "My Theme"`.
- [ ] `hooks/register.tsx`: the matcher `on('command.run', { command: 'my-theme' }, ...)`. This one has to be the id
      written out as a plain string. The engine reads it from the source before anything runs, so the `ID`
      constant does not work there.
- [ ] `hooks/register.tsx`: `const ALT`, which describes your scene.
- [ ] `LICENSE`: your name.
- [ ] This README: replace it with a few lines about your theme and how to install it (an example is at the end).

A search for `my-theme` and `My Theme` across the folder should then find nothing.

## 2. Draw your scene

Everything you see comes from `SCENE` in `hooks/scene.ts`. It is an ordinary SVG with a `<style>` inside it.

- Keep `viewBox` and `preserveAspectRatio="xMidYMid slice"` so it fills any window, wide or tall.
- Animate with CSS only. The scene runs no script and loads nothing: no links to fonts, images or other files.
- Keep it under 131,072 characters.
- Keep the busy parts away from the middle, where chat text sits, and the bottom, where the message box sits.
- Add a `prefers-reduced-motion` rule that stills it.
- Set `glass` in `register.tsx` (blur, tint, opacity) so chat text stays easy to read over your scene.

The quickest way to work on it is Backdrop's live view: open [backdrop.dev](https://backdrop.dev), go to Studio,
scroll to the live view, choose the SVG scene tab and paste everything between the backticks of `SCENE`. It redraws as you type, under a mock
Claude window with glass, in a dark or a light window.

## 3. Try it in Claude Desktop

The terminal draws no backdrop, so try it in Claude Desktop. Point Claude Code at this folder in
`~/.claude/settings.json` (on Windows `%USERPROFILE%\.claude\settings.json`):

```json
{
  "env": {
    "CLAUDE_CODE_PLUGIN_DIRS": "/full/path/to/your-theme",
    "CLAUDE_CODE_PLUGIN_DIR_WATCH": "1"
  }
}
```

Start a new session in Claude Desktop, send a message, then run `/your-theme`. With `CLAUDE_CODE_PLUGIN_DIR_WATCH`
set, saving a file reloads the theme. `/your-theme off` clears it. Remove these two lines when you are done.

## 4. Make preview.png

`preview.png` sits at the root of the repo, 16:10 (1600x1000 is good) and at most 1 MB. It is the picture people
see before they install, and the picture review looks at. To render it from your scene with Node 22.18 or later
and Chrome:

```bash
node -e "import('./hooks/scene.ts').then(m => require('fs').writeFileSync('scene.svg', m.SCENE))"
```

```bash
chrome --headless --hide-scrollbars --window-size=1600,1000 --screenshot=preview.png scene.svg
```

On Windows Chrome is usually `"C:\Program Files\Google\Chrome\Application\chrome.exe"`, and on macOS
`"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`. Give the screenshot the full path to
`scene.svg`. A screenshot of the theme in Claude Desktop, cropped to 16:10, works too.

## 5. Check it

Run these from the folder that holds your theme folder, not from inside it, with your folder's name in place of
`your-theme`:

```bash
claude plugin validate ./your-theme
```

Then run Backdrop's own check, the one CI runs on your theme. Clone the registry next to your theme, not inside it:

```bash
git clone https://github.com/getmote/backdrop.git backdrop-registry
```

```bash
node backdrop-registry/scripts/check-themes.mjs --dir ./your-theme
```

`ok` means it passes what CI checks on your theme. It needs Node 22 or later, git, and the `claude` CLI. Keep the
`.gitignore` lines for `.claude-plugin/types/` and `node_modules/`: Claude Code writes the first once it has loaded
your folder, and the check skips both only while git ignores them.

## 6. Publish

1. Push your changes to GitHub. The repo must be public. If you made it with Use this template, it is already on
   GitHub: commit and push to it.
2. Copy the full commit id you want published: `git rev-parse HEAD`.
3. Open a pull request on [getmote/backdrop](https://github.com/getmote/backdrop) that adds one file,
   `themes/<your GitHub login>/<your-theme>.json`:

```json
{
  "repo": "you/your-theme",
  "sha": "the full 40-character commit id",
  "name": "Your Theme",
  "command": "/your-theme"
}
```

The guide covers each step, what CI checks and what happens after merge.

## A README for your theme

Replace this file with something like:

````markdown
# Night Train

Lit windows sliding past a dark valley, in ordered dither. A theme for Claude Desktop from
[Backdrop](https://backdrop.dev).

## Install

```
/plugin marketplace add getmote/backdrop
/plugin install night-train@backdrop
```

On Claude Code 2.1.275 or later, one line does both: `/plugin install night-train --marketplace getmote/backdrop`.

Installing changes nothing. Run `/night-train` to turn it on and `/night-train off` to clear it. It shows behind the
session window in Claude Desktop, in a session where you have sent a message. The terminal draws no backdrop.

## What it does

It sets one backdrop and registers one command. The scene is an SVG animated by its own CSS: no scripts, no network,
nothing read from your machine. It keeps one value, `on` or `off`, so your choice holds across sessions.
````
