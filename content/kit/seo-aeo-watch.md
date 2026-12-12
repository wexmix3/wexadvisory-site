The free code is on GitHub. This kit gets you from zero to a correct first report: the right keywords, the Google keys most people get stuck on, how to read the first email, and what to do when a run goes red.

Set aside about an hour for the first pass. After that it runs every Monday on its own.

> **What you need before you start:** a GitHub account, a card for a $50 DataForSEO top-up (it lasts well over a year at this volume), and an Anthropic API key. Search Console and Bing are optional and free.

## 1. Pick 5 searches and 3 buyer questions

This is the step that decides whether the report is useful. Track the wrong searches and you get a clean weekly report about nothing.

**The 5 Google searches.** Each one should be something a buyer types when they are ready to hire or buy, not when they are researching a topic.

- Good: "bookkeeper for restaurants", "emergency plumber austin", "ai consultant for small business".
- Cut: your own business name (you already rank for it), one-word terms ("marketing"), and "how to" searches (those are learners, not buyers).
- Cut anything you could never rank for this year. A 3-person firm will not beat national directories on "lawyer". It can rank on "estate planning lawyer east austin".
- If location matters, add it to the keyword or give that keyword its own `location_name`.

**The 3 ChatGPT questions.** Write them the way a buyer asks a chatbot, as a full question, in their words.

- Good: "Who can set up automated bookkeeping for a small restaurant?"
- Cut: questions with your name in them, and questions so broad any big brand answers them.

Use the worksheet (download at the bottom) to list candidates and score them. Or paste this into Claude:

```
I run [business, one line]. My buyers are [who] in [where].
Give me 15 Google searches a buyer types when they are ready to hire
someone like me, and 6 questions they would ask ChatGPT before hiring.
Rules: no searches with my business name, no one-word terms, no "how to"
searches. Mark each search local or national. Then pick the 5 searches
and 3 questions most likely to bring a paying customer, and say why in
one line each. Do not invent search volumes or rankings.
```

Pick the final 5 and 3 yourself. Claude does not know which jobs make you money.

## 2. Setup, step by step

1. **Copy the repo.** Go to [github.com/wexmix3/seo-aeo-watch](https://github.com/wexmix3/seo-aeo-watch), click *Use this template*, and make your copy **private**. Your keywords and weekly numbers will live in it.
2. **DataForSEO.** Sign up at [app.dataforseo.com](https://app.dataforseo.com/) and add $50. Your API login and password are under *API Access*. They are not your website login.
3. **Anthropic key.** [platform.claude.com](https://platform.claude.com/) > API keys > Create key. Add a few dollars of credit; a year of this costs about 50 cents.
4. **Config.** In your copy, open `config.example.json`, copy it to a new file called `config.json`, and fill in:
   - `name`: your business name.
   - `domain`: your site without `https://` (for example `example.com`).
   - `brand_patterns`: every way your name appears in text, including the domain.
   - `keywords` and `chatgpt_questions`: the 5 and 3 from step 1.
   - Commit the file. The run refuses to start if it still has the example name, domain or keywords, so you cannot spend money on a half-filled config.
5. **Secrets.** Repo *Settings > Secrets and variables > Actions > New repository secret*. Add three: `DATAFORSEO_LOGIN`, `DATAFORSEO_PASSWORD`, `ANTHROPIC_API_KEY`. Paste each value only into that box, never into a chat or a file.
6. **First run.** *Actions > SEO/AEO Watch > Run workflow*. It takes 5 to 45 minutes, most of it waiting in DataForSEO's queue. When it turns green, open the run, scroll to *Artifacts*, and download the report.

Optional email: add `SMTP_HOST` (`smtp.gmail.com`), `SMTP_USER` (your Gmail address) and `SMTP_PASSWORD`. For Gmail the password must be an **app password** from [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords) (you need 2-step verification on). Your normal Gmail password will not work.

## 3. Google Search Console (the step people get stuck on)

Search Console adds your real clicks and impressions. Google makes the key hard to get. Follow this exactly, in order. Budget 15 minutes.

**Before you start:** your site must already be verified in [Search Console](https://search.google.com/search-console), and you need to know how it is listed. A domain property is written `sc-domain:example.com`. A URL-prefix property is the full address with a trailing slash, `https://www.example.com/`.

1. Go to [console.cloud.google.com](https://console.cloud.google.com/), sign in with the Google account that can see your Search Console, and create a new project (any name).
2. *APIs & Services > Library*, search **Google Search Console API**, click *Enable*.
3. *Google Auth Platform* (older consoles call it *OAuth consent screen*): choose **External**, fill in an app name and your email, save.
4. **Publish the app.** Under *Audience*, click *Publish app* so the status says **In production**. Skip this and your key dies after 7 days, which is the most common reason this breaks in week two. You do not need Google's verification for your own use.
5. *Clients > Create client*. Type **Web application**. Under *Authorized redirect URIs* add exactly `https://developers.google.com/oauthplayground`. Save, and keep the **Client ID** and **Client secret** open.
6. Open the [OAuth 2.0 Playground](https://developers.google.com/oauthplayground). Click the gear (top right), tick **Use your own OAuth credentials**, paste your Client ID and secret.
7. In the box under the list on the left, type `https://www.googleapis.com/auth/webmasters.readonly` and click *Authorize APIs*. Sign in with the same account. Google will warn that the app is not verified: click *Advanced*, then *Go to (your app)*. It is your own app.
8. Click **Exchange authorization code for tokens**. Copy the **Refresh token**.
9. Add three GitHub secrets: `GSC_CLIENT_ID`, `GSC_CLIENT_SECRET`, `GSC_REFRESH_TOKEN`.
10. In `config.json`, set `search_console.property` to your property exactly as in *Before you start*, and commit.

**If a bigger company shares your name**, its brand searches can make you look like you rank when you do not. Add a filter in `search_console.exclude_query_regex`. Example: for a business called "Acme Plumbing" sharing a name with a large Acme, `"^(?!.*plumb).*\\bacme\\b"` drops searches for plain "acme" and keeps "acme plumbing". Paste your own case into Claude and ask for the pattern, then check it against a few real searches from your Search Console.

## 4. Bing Webmaster Tools (5 minutes)

ChatGPT search and Copilot draw on Bing's index, so Bing is worth the 5 minutes.

1. Add and verify your site at [bing.com/webmasters](https://www.bing.com/webmasters). If it is already in Google Search Console, the import option does this in one click.
2. Gear icon > *API access* > *API Key*. Generate and copy it.
3. GitHub secret `BING_WEBMASTER_API_KEY`, and in `config.json` set `bing.site_url` exactly as the site is listed in Bing, for example `https://www.example.com/`.

## 5. Reading your first report

The first report is a baseline. Nothing has moved yet because there is no last week. Read it for where you stand.

- **Top 10 on X/5.** How many of your searches show you on Google's first page. 0 is common for a new or small site. That is the point of tracking it.
- **AI Overview.** Whether Google showed an AI answer above the results for each search, and whether it cited you. An Overview that cites competitors and not you is the clearest opening the report can show you.
- **ChatGPT names you on X/3.** Whether ChatGPT named your business when asked like a buyer. The report lists who it named instead and which sites it cited. Those cited sites are where to get listed or mentioned.
- **Do.** One or two lines Claude wrote from the numbers. Every number in them was checked against the data. If a line failed the check twice it is withheld, and the subject line says "(some lines withheld)". That is the system working, not breaking.
- **Cost line.** What this run cost, the last 31 days, and what is left on DataForSEO.

From week two the report adds a **Trend** section: what moved, what got cited, what dropped.

## 6. Turn a "Do" line into a page edit

The Do lines say what to fix. This prompt turns one into the actual change. Paste it into Claude with the Do line and the page as it is now:

```
Here is one action from my weekly SEO report:
[paste the Do line]

Here is the current text of the page it is about:
[paste the page, or its URL if Claude can read it]

Write the edit: the new title tag, meta description, and the paragraph or
section to add or change. Rules:
- Use only facts that are on my page or that I give you below. Do not
  invent numbers, clients, results, prices or reviews.
- Where you need a fact you do not have, write [brackets] for me to fill.
- Write for a buyer, plainly. No buzzwords.
- Show the before and after side by side.
Facts I can give you: [anything true you want used]
```

Make one edit per week and let the report tell you if it moved. Changing ten things at once means you never learn which one worked.

## 7. When something goes wrong

Every problem shows up as a subject line, a red run, or a notice on the run page. Find yours here.

| What you see | What it means | What to do |
|---|---|---|
| Run skipped, notice "Not set up yet" | No `config.json` in the repo. | Do step 2.4 and commit. |
| Run red: "ANTHROPIC_API_KEY is not set" | The secret is missing or misnamed. Nothing was spent. | Add the secret with that exact name. |
| Run red: config error naming the example values | `config.json` still has example name, domain or keywords. Nothing was spent. | Replace them with yours. |
| Subject: "FAILED" | Something broke. The email and run page show the last log lines. | Read the log lines. Most are a wrong secret. If the searches were already queued, re-run the same day with mode **collect** so you do not pay for them twice. |
| Subject: "FAILED", log says refused by spend cap | It hit the daily or 31-day cap you set. | Usually a few manual re-runs in one day. Wait a day, or raise `caps` if you added keywords. |
| Subject: "skipped: DataForSEO balance low" | Not enough money left for this week. Nothing was spent. | Top up DataForSEO. |
| Subject: "SWITCHED OFF" | It could not save its spend ledger, so it turned itself off rather than risk overspending. | Usually branch protection on `main` blocking the bot's push. Allow it, then *Actions > SEO/AEO Watch > Enable workflow*. |
| Notice: "Not emailed" | No `SMTP_HOST` secret. | Add the email secrets, or read the report from the run's artifact. |
| Subject ends "(some lines withheld)" | A Do line cited a number not in the data, failed again on retry, and was held back. | Nothing. Read the lines that passed. |
| Report says "Search Console could not be read" | The Google key or property is wrong. The rest of the report is fine. | Check the property format, and that the app is **In production** (step 3.4). A key from a Testing app dies after 7 days. |
| Report says Bing "not connected" | No Bing key. | Optional. Do section 4 if you want it. |
| No run on Monday at all | GitHub turns off scheduled runs on forks, and on public repos after 60 days with no commits. | *Actions* tab > enable workflows. The weekly commit counts as activity, so this mostly hits forks. |

## 8. Cost and caps

- Default: 5 searches and 3 questions, about **$0.03 a week**. The domain overview adds $0.012 once every 28 days.
- Each extra search adds about $0.002 a week. Each extra ChatGPT question about $0.0012.
- The caps in `config.json` (`day_usd` 0.50, `rolling_31d_usd` 3.00) are checked in code before every paid call. Raise them only when you add searches, and keep the daily cap low: it is what stops a stuck loop.
- Check before you spend: `python watch.py --dry-run` prints the plan and an estimate that errs high.

That is the whole kit. If you get stuck on a step, the troubleshooting table covers every message the code can send.
