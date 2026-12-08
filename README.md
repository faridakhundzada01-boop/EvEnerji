# EvEnerji

EvEnerji is a browser based utility coach for households in Azerbaijan. It uses Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion and Recharts. The static export needs no API keys or backend.

## Run locally

From this project folder with Node.js 22 and npm:

~~~powershell
npm ci
npm run dev
~~~

Open http://localhost:3000. Run `npm run build` to produce the deployable website in `out/`.

## Live demo

Visit `/demo/` and select the full 2025 Azerbaijan household dataset or the one-day sample. Pause, restart, change speed, jump to another date, and switch between minute readings and the running daily total. The red lines are independently editable for each meter and chart mode. The default minute limits use the 95th percentile of nonzero readings, excluding flagged anomalies and away days. The daily limits use the 90th percentile of daily totals for days that were not marked away, grouped by month. These are synthetic demo baselines.

The 365 daily totals and 525,600 minute readings are provided in `public/replay/` as one summary and 12 chronological month files. Water is shown in litres in the simulator and cubic metres on household bills. To rebuild the replay files from the supplied CSVs, run:

~~~powershell
node scripts/import-replay.mjs "<DAILY_CSV>" "<MINUTE_CSV>"
~~~

The language control persists Azerbaijani, English, Uzbek or Turkish in this browser. Evo is available from the lower right corner. Grounded app answers work in all four languages. On supported desktop browsers with an available local language model, Evo can use on-device AI for additional English questions.

## Publish to Netlify

1. From the Netlify dashboard, choose **Add new project → Deploy manually** and upload the `out/` folder, or use **Import an existing project** to connect a Git repository.
2. For a Git deployment, use `npm run build` as the build command and `out` as the publish directory. Both are configured in `netlify.toml`. Use the project folder as Netlify’s base directory if the repository contains other files.
3. Open the public URL Netlify assigns. On an anonymous deployment, claim the site within Netlify’s time limit to keep it online.

## Pilot model

A household starts with no recorded bills. Enter monthly totals and add bills from the same months last year as baseline records. The 1, 3 and 12 month score windows end at the latest bill. Demo bills and comparison households are illustrative.

The pilot defines consistency as the share of matched months that meet the selected goal. Household adjustments are editable estimates. An optional away day can be assessed using 24 hourly electricity readings. The scoring comparison excludes the day, while bills and charts retain the full total. Gas estimates use recorded calendar-year consumption. Water and national reference figures remain provisional.

Settings and household readings are kept in browser storage. The build uses the requested Next.js 14, which is outside the framework’s support window.


## Submission

The [CECECO Hackathon report](docs/EvEnerji-CECECO-Report.docx) documents the project and includes the demo link.
