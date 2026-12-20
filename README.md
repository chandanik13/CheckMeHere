# Chandani Kumari · A moonlit journey

A portfolio built with Next.js 15, React 19, TypeScript, GSAP, Lenis and Howler.
The guide is a hand-drawn SVG character. The three landscapes and all audio are local assets. The theme, *Petal Hop*, is a playful original instrumental.
No outside services or API keys are required at runtime.

## Start in VS Code

1. Extract the ZIP. Open the folder that contains `package.json` in VS Code.
2. Install Node.js 22 or 24 LTS with npm. Open a new terminal in VS Code.
3. Run these commands separately.

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the address printed in the terminal.
Use Ctrl+C to stop the server. On Windows, if PowerShell blocks npm.ps1, use the Command Prompt terminal in VS Code or type `npm.cmd` in place of `npm`.

## Check and build

Stop the dev server before running the following commands.

```sh
npm run typecheck
npm run build
npm start
```

The build writes a static website to `out/`. The last command serves that folder locally.
Open the URL displayed in your terminal. Double-clicking the HTML file skips the web server and breaks root-relative assets.

## How to customize

| Change | File and setting |
| --- | --- |
| Name, education, bio, links, projects, skills, milestones, captions | `src/content/site.ts` |
| Project links | Fill in each project's `repo` with its full GitHub URL. Until then each chest links to the profile. |
| Skills | The first bar counts listed skills relative to the largest school. To display a self-rating, add a topic and your own 0–100 value to `ratings`. Use the exact topic spelling. |
| Mimic | Set `mimic` to true on the chosen chest. The original choice is AtomAlign. |
| Palette and fonts | Edit the variables in `src/app/globals.css` and the local font imports in `src/app/layout.tsx`. |
| Landscapes | Swap the three WebP files in `public/art/`. Edit scene lighting in `src/styles/landscape.css`. |
| Face, coat and staff | Edit `src/character/ElfHead.tsx` and `src/character/ElfArt.tsx`. |
| Poses and movement | Use `src/styles/guide.css`, `src/character/Elf2D.ts` and the stops at the top of `src/character/Guide.tsx`. |
| Music and sound effects | Replace `public/audio/theme.mp3` or the named effects. See [the sound map](public/audio/README.md). Restart the server. |

## Try the interactions

- Choose either entrance or scroll straight to the chapters. Sound is opt-in on every page load. Use the sliders icon for volume.
- Use the diamond markers on desktop or the chapter menu on a phone. Tab through the controls and press Enter to activate them.
- Open a spellbook, try all four chests, or press the guide to make her wave with the keyboard.
- Hover over the guide, drag her by the collar, or let her rest for about eight seconds. Type `frieren` for the flower spell.
- The system's reduced-motion setting disables the intro, particle effects and character animation.

## Deploy on Vercel

For a personal noncommercial portfolio, the [Hobby plan](https://vercel.com/docs/plans/hobby) has a free tier with usage limits.

1. Review the contact details you want visible publicly. Create a new empty repository on GitHub.
2. In VS Code, open Source Control, select **Initialize Repository**, stage your files, and commit them. Add your new remote and push. The included .gitignore excludes generated folders.
3. Open [Vercel New Project](https://vercel.com/new), connect GitHub and import that repository.
4. Set the root to the directory containing `package.json`. Select Next.js and keep the default build settings. The build command is `npm run build`. No environment variables are needed.
5. Select **Deploy**. Test the resulting link on your phone and laptop. Push changes to your production branch to update the site.

See [Vercel's Git deployment guide](https://vercel.com/docs/git) and [Next.js static export](https://nextjs.org/docs/15/app/guides/static-exports).

## Files

[FILE-TREE.md](FILE-TREE.md) lists the exact paths in the downloadable project. Start reading at `src/app/page.tsx`.
