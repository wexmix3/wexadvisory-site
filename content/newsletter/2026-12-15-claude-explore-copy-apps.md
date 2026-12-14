---
number: 4
title: "Claude's new app gallery: copy, change, and one setting to check"
description: "On December 9, Anthropic opened Explore, where you can copy an app someone built in Claude and make it yours. What to try, what to keep paying for, and the Team setting to check."
date: 2026-12-15
draft: false
---
**Happy Tuesday.** On December 9, Anthropic opened a gallery of small apps people have built in Claude, ready to copy and change. My hunch: some of what you pay for monthly is a calculator or a tracker with a login screen. Copying one won't replace your payroll software, but it turns "which app should I buy" into "could I just make this."

In this issue:
- Claude's Explore page: what you can copy, what to keep paying for, and the Team setting to check.
- A prompt that sorts your software subscriptions into keep, cut and try-building, plus a free time tracker that sends invoices.
- **Plus:** Google's team agents get their own Workspace accounts, Stripe inside Claude Duet, an image model that exports clean logos, and an FBI alert on automated attacks.

## The big one

_The app you need may already exist in someone else's Claude account. Sharing yours takes a minute of thought._

### Should you copy a Claude app instead of paying for one?
<!-- published: 2026-12-09 -->

On December 9, Anthropic [opened Explore](https://claude.com/resources/articles/explore-artifacts), in beta on web and desktop. It's a page for finding artifacts, the small apps Claude builds when you describe them. "Companies on Team and Enterprise get their own Explore page, and anyone can browse a public one." When one fits, you choose "Make your own" to get a private copy, then tell Claude what's different. In Anthropic's words, "You'll need a Claude account, but you don't need to code." The public page and public profiles aren't available in the EU or UK.

Anthropic says Klaviyo's teams have made more than 7,000 artifacts this year, including Black Friday and Cyber Monday trackers. Anthropic's [help page on copying](https://support.claude.com/en/articles/18944521-use-explore-to-find-and-make-your-own-artifacts) adds that "Anyone with a Claude account, on any plan, can make their own version of an artifact in Explore."

Two cautions come from Anthropic itself. First: "We haven't verified everything these artifacts do, so check what an artifact can access before you connect your accounts." Second, on Team plans, Explore is switched on from the start. Anthropic's [admin page](https://support.claude.com/en/articles/18944548) says it's "on by default for Team plans and off by default for Enterprise plans," and Team plans start with all artifacts included. Only artifacts already shared with the whole organization, a group or by public link can appear, but the announcement warns that a coworker's copy of yours "may include the original's files and any saved data they can see."

My read: copy freely for math or tracking jobs, like a quote calculator or a shift schedule. Keep paying for anything that moves money or holds records you must keep. The IRS, for one, says to [keep employment tax records](https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records) "for at least 4 years after the date that the tax becomes due or is paid, whichever is later." A copied app is a private tool you made, not a system of record you'd want an auditor to rely on.

![Diagram: how Claude's Explore page works. Browse: anyone can browse the public page, and Team and Enterprise companies get their own page. Make your own: anyone with a Claude account, on any plan, gets a private copy and tells Claude what to change, with no coding. Check first: Explore is on by default for Team plans and off by default for Enterprise; a coworker's copy may include the original's files and saved data they can see; Anthropic hasn't verified everything artifacts do, so check access before connecting accounts.](/newsletter/4/claude-explore-check.png)

> **What to do this week**
> - On a Team plan, open your Claude admin settings and look at what's shared with the whole company before staff start copying. Owners can remove an artifact from Explore (it stays shared by link).
> - Pick one paid tool that only calculates or tracks, browse Explore for something close, and choose "Make your own." Try it for a month before you cancel anything.
> - Before you connect email, files or payments to an app someone else built, check what it can access.

<!-- share -->

## Quick hits

#### Tools you use

<!-- published: 2026-12-09 -->
**Google's team agents get their own Workspace accounts.** Google [introduced the Gemini agent and "minis"](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace) on December 9. Each team mini "gets its own verified Workspace account" and starts with no access to private data until its owner grants specific Drive folders, email threads or Chat spaces. New self-service Business Standard and Business Plus customers get the agent gradually from December 9; existing Business and Enterprise customers "over the coming weeks." Minis are in preview. Google gives no price. **For you:** if you're on Workspace, decide now which one folder you'd let an agent read first.

<!-- published: 2026-12-08 -->
**Clean logos and editable posters from one image model.** Google's [Nano Banana 3](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/), released December 8, can split a flat image into background, objects and text, and "Create stickers, icons, and assets on transparent backgrounds." It's rolling out in the Gemini app, among other places, and to select Workspace Business and Enterprise subscriptions. **For you:** fix the headline on an old flyer without redoing the whole design.

#### Money

<!-- published: 2026-12-10 -->
**Stripe works inside Anthropic's agent for small businesses.** On December 10, Stripe said its services in Claude Duet, which it calls "Anthropic's proactive agent for professionals and small business owners," are available "in preview for businesses on Stripe." With it, businesses can send invoices and payment links and issue refunds, among other things. "Claude Duet is designed to check in with you before taking important actions," and you can set spending limits per provider. [Stripe's post](https://stripe.com/blog/launch-and-grow-your-business-faster-with-stripe-in-claude-duet) gives no pricing or country list. **For you:** if you try it, set the spending limits before anything else.

#### Rules and risks

<!-- published: 2026-12-05 -->
**The FBI warns of largely automated attacks.** A December 5 [FBI public service announcement](https://www.ic3.gov/PSA/2026/PSA261205), alert I-120526-PSA, says malicious actors have run "SI-enabled" campaigns across critical infrastructure sectors since at least October 2026, and that ARTEX, an autonomous penetration testing framework, "is one example of a broader shift toward SI-driven, largely automated cyberattacks." It doesn't single out small businesses, but one fix fits any shop: "Inventory all internet-facing applications." **For you:** list every login page your business exposes and turn off the ones nobody uses.

## Repo of the week: Kimai

Kimai is, in its README's words, "a professional grade time-tracking application, free and open-source." For a service business, the useful parts are "invoicing," "user/customer/project specific rates" and "money and time budgets": track hours by client, then bill from them.

**Setup:** hard for a non-developer. It needs PHP 8.2 or newer, MariaDB or MySQL, and "A webserver and subdomain." **Cost:** free (AGPL-3.0 license), plus your server. If you'd rather not host it, the README points to a hosted Cloud version and doesn't list its price. We read the docs, haven't run it. [kimai/kimai](https://github.com/kimai/kimai)

## Prompt of the week: sort your software subscriptions

For year end, when renewals stack up.

```
I run a small business and want to cut what I pay for software without losing anything I need.

Details:
- My business: [what you do, and how many people work there]
- Subscriptions: [each tool, its monthly or yearly cost, and its renewal date]
- Who uses each one and how often: [e.g. "Bookings: front desk, daily"]
- What each one holds: [e.g. customer records, payroll, invoices, nothing saved]
- Which ones move money: [names]
- Records I must keep, as far as I know: [e.g. tax, payroll, client files]

Write:
1. A table with one row per tool: keep, cut, downgrade, or "could be a simple homemade app", with one line on why.
2. Mark "keep" for anything that moves money or holds records I must keep, unless I tell you otherwise.
3. For each tool I cut, the steps to export my data first, in plain words.
4. The total I would save each year if I followed the table.

Use only the costs I gave you. Don't guess a price. Where a detail is missing, write [ASK ME].
```

What one run with made-up details gave back:

> Here is my read of your seven subscriptions. I used only the costs you gave me.
>
> Rule 2 applied: every tool that moves money (PawBook, SuitePay, TallyLedger) or holds records you must keep (SuitePay, CloudBox) is marked keep.
>
> If you only do the two clear cuts, ShiftGrid and SnapFlyer, you save **$528 per year**. The QuickQuote replacement would add another $228.

## From Wex Advisory

For RECO, a two-founder team, we built a dashboard that, in co-founder Nolan Weiss's words, "brings our CRM, marketing, financials, and daily tasks and reminders into one clear view." The founders estimate it gives them back 5+ hours a week. [See the RECO case](https://www.wexadvisory.com/work).

Paying card fees you can't explain? The [free card fee check](https://www.wexadvisory.com/card-fee-check?from=newsletter) takes 1 to 3 recent months of statements and tells you what processing really costs, which fees to question, and whether your rate is fair.

Thanks for reading. See you next Tuesday.

Max
