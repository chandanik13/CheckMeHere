# CheckMeHere 🌙

Hi, I’m Chandani Kumari, an Information Technology student at I2IT, Pune. This is my portfolio.

I wanted to see what my journey through IT would look like as a little fantasy story. My skills ended up in a spellbook, my projects went into four treasure chests, and an elf came along to show you around.

Give her about eight seconds without moving your mouse. She’ll fall asleep.

![A winding path through wildflowers above a moonlit valley](public/art/valley.webp)

## What’s in the chests?

- **Hybrid Resume Screener** ranks résumés against a job description. Before scoring, it checks for hidden text and sentences copied from the job description.
- **AtomAlign** helps teams set goals and track progress. What you can do depends on whether you’re an employee, a manager or an admin.
- **Linux Log Analyzer and Automated Intrusion Blocker** spots repeated failed SSH logins. It starts in dry-run mode so you can see which IPs it would block.
- **TenantSplice** is my design for restoring one tenant’s accidentally deleted records while leaving everyone else’s data alone.

One of the chests bites. I’ll let you find out which one.

## A few things to try

You can pick up the elf and drop her back on the path. The higher you lift her, the louder she lands. Choose **Enter with sound** to hear it, along with the background track, [*Petal Hop*](public/audio/theme.mp3).

<details>
<summary>There’s a hidden spell, too 🌸</summary>

Type <code>frieren</code> anywhere on the page to fill the screen with flowers. The effect stays off if your device uses reduced motion.

</details>

## How I built it

I used **Next.js 15, React 19 and TypeScript**. The elf is a [layered SVG](src/character/ElfArt.tsx), so her eyes can follow the cursor while her hair and staff move separately. GSAP handles her movement between chapters, Lenis smooths the scrolling, and Howler plays the music and sound effects.

I keep my [portfolio content](src/content/site.ts) in one file. When I add a project, I can write the description and tech stack there without touching the animation code.

## Run it locally

With Git and Node.js 22 or 24 installed, run these commands one line at a time.

```sh
git clone https://github.com/chandanik13/CheckMeHere.git
cd CheckMeHere
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the address printed in your terminal. The artwork and audio are included, so you don’t need any API keys.

<details>
<summary>Check the code and preview the production build</summary>

Stop the development server with <kbd>Ctrl</kbd> + <kbd>C</kbd>, then run the following commands.

```sh
npm run typecheck
npm run build
npm start
```

The build creates a static site in <code>out/</code>. Open the address printed by the last command.

</details>

[Project files](FILE-TREE.md) · [Sound effects](public/audio/README.md) · [LinkedIn](https://www.linkedin.com/in/chandani-kumari-3a6668315/) · [Email me](mailto:it.kumarichandani27@gmail.com)
