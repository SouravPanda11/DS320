# DS 320 — Interactive presentation

A static classroom slide deck with no build step or dependencies.

## Run

Open `index.html` directly, or serve the project folder:

```powershell
python -m http.server 3200
```

Visit http://localhost:3200. Both options support the slide files and animation. The project is compatible with GitHub Pages using the repository root; nothing has been published.

## Publish with GitHub Pages

1. Create a public GitHub repository, such as `ds320-peer-review`.
2. Upload this project's files to the repository's root, preserving the `slides/` folder. Include `.nojekyll`, which lets GitHub serve the static files without Jekyll processing.
3. In the repository, open **Settings > Pages**.
4. Select **Deploy from a branch**, then choose **main** and **/ (root)**. Save.
5. Wait for deployment to finish and open the website URL shown in Pages settings. No package installation or build command is needed.

The URL will usually be `https://YOUR-USERNAME.github.io/ds320-peer-review/`. Upload later edits to the same branch to deploy updates.

After the presentation, select **Unpublish site** in Pages settings to remove the live deployment while retaining the project. To disable branch-based publishing, set the publishing branch to **None** and save. You can then keep the repository, make it private, or delete it. Making a repository private alone is not a reliable way to restrict access to a published Pages website across GitHub plans; disable the website first if you want it offline.

## Edit slides

| File | Purpose |
| --- | --- |
| `slides/slide-01.js` | Centered **Mock Peer Review** opening slide. |
| `slides/slide-02.js` | **How Peer Review Works**: content, figure, and animation logic. |
| `slides/slide-02.css` | Styles specific to the peer-review animation. |
| `slides/slide-03.js` | **Peer Review Incentives**: incoming author feedback, outgoing reviewer feedback, a five-person nonparticipation example, and rewards following completed reviews. |
| `slides/slide-03.css` | Two-column discussion layout for the incentives slide. |
| `slides/slide-04.js` | **Mock Peer Review for Case Study**: Google, Amazon, and Palantir take turns presenting while members of the other teams provide feedback. |
| `slides/slide-04.css` | Full-width perspective classroom, desks, seated reviewers, presenting team, and animated feedback. |
| `slides/slide-05.js` | **Mock Peer Review Requirements**: review fields, individual/group incentives, and an interactive completion and rating-average example. |
| `slides/slide-05.css` | Two content columns above a full-width simulation for slide 5. |
| `slides/manifest.js` | Slide order, titles, script paths, and optional stylesheet paths. |
| `index.html` | Shared header, slide container, and navigation. |
| `app.js` | Slide loading, lifecycle, keyboard controls, and fullscreen. |
| `styles.css` | Shared theme, title slide, and title-above-two-columns layout. |

Each slide file registers an object in `window.PresentationSlides` with `html` and an optional `mount(root)` function. Put the slide's text in its HTML template. `mount` runs after insertion and may return `destroy`, `reset`, and `visibilityChanged` methods. Clean up timers and external event listeners in `destroy` so slides stop running after navigation.

To add a slide, create its file and add one entry to `slides/manifest.js`. The menu, count, and progress indicator update automatically. Scripts load on first visit and are cached; revisiting mounts a fresh slide. Slide markup is never stored in `index.html`. Plain scripts preserve direct-file access without a server or build tooling.

## Presentation controls

- Previous/next buttons, Left/Right arrows, or Page Up/Page Down navigate.
- The slide menu and `#slide-1` through `#slide-5` links provide direct access.
- **F** toggles fullscreen, subject to browser permissions.
- On slide 2: **Pause / Play**, **Next step**, and **Reset / replay** control the animation. **R** also resets it.
- The visual keeps one row per artifact so its progress is visible across all four stages.
- On slide 3, all four diagrams animate continuously with no pause control. The incentive diagram pairs each completed review with a reward token, using staggered checkmarks followed by rewards; no point value is assigned. The shared reduced-motion setting still applies.
- On slide 4, a full-width classroom scene fills the space beneath the title, with a projection screen, presenters, seated reviewers, desks, laptops, and a central aisle. The presenting team rotates every 4.8 seconds. Select a team to show its presentation immediately. Audience members write reviews and send feedback to the presenting team; there is no artifact submission stage. People are illustrative, not actual team membership counts. Reduced-motion preferences disable automatic rotation; team selection still works. Leaving the slide clears its timer.

## Peer-review illustration

Slide 2 uses a full-width, four-column visual. The first column pairs each of five human icons with one paper artifact icon. The second shows the four assigned peers as large, colored numbers, excluding that artifact's owner. The third fills all five completed reviews together; the fourth shows feedback returning to the original owner. Each artifact keeps the same row throughout, and person colors remain consistent across columns. Connecting arrows turn mint as artifacts move forward and purple when feedback is returned. Smaller screens can scroll the workflow horizontally.

The demonstration continuously replays all four stages. Submission, distribution, and completed reviews each last 1.8 seconds; feedback remains visible for 2.2 seconds before the next replay. There is no intermediate reviewing state. Next step pauses autoplay and advances one stage, wrapping to submission after feedback. Replay restarts the demonstration. Leaving the slide stops its timer; returning starts a fresh demonstration. Background tabs suspend the timer. Reduced-motion preferences disable autoplay and animation; manual controls remain available.

The five-person process is a general illustration. Slide 4 introduces the three named teams. Slide 5 specifies strengths, weaknesses, suggestions for improvement, and an overall rating from 1 to 5. A complete submitted review and rating earns **2.5 individual points**, for **5 points across two reviews**. All ratings received by a team are averaged, and that same average is added to **each member's** individual points. The group average is not divided among members.

Slide 5's simulation follows a two-source diagram: individual review submissions at upper left and received ratings at upper right feed through arrows into a centered result card below. The result has separate individual and group-average columns, with the total underneath. Each submission adds 2.5 individual points. The received ratings have two columns, Amazon and Palantir, each with five random editable scores from 1 to 5. These are illustrative submissions, not actual enrollment counts or student ratings. All ten scores enter the group average. Shuffle regenerates the ratings while keeping individual submissions; Reset clears submissions and generates new ratings. Changing the ratings this member gives other teams never changes Google's group average or the fixed credit per submission. Invalid or missing received ratings suspend the average and total and show an error. Calculations use unrounded means; displays use two decimal places. The submission buttons represent completed written reviews and ratings; the demo does not record real grades.
