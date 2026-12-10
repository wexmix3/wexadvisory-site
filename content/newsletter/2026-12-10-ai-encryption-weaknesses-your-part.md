---
number: 3
title: "AI found weaknesses in some internet encryption. Here's your part"
description: "On December 2, US agencies said AI companies had disclosed discoveries affecting some encryption in use. Here's an owner's part, plus Meta's new AI label rule."
date: 2026-12-10
draft: false
---
**Happy Thursday.** On December 2, the White House's cyber office, the NSA and CISA said AI companies had disclosed discoveries that affect some of the encryption in use. Big tech and payment companies have started moving to newer encryption. The fix still has to reach your laptop, your phone and the apps holding your customers' details. Your part is small and dull, and I'd do it before the holidays.

In this issue:
- AI labs found weaknesses in some internet encryption. Who is fixing what, and what's yours.
- A prompt that writes your vendors a security email, and a free document archive you run yourself.
- **Plus:** Meta's AI label rule, Shopify's Black Friday AI orders, faster live translation, and Google's scam ad tips.

## The big one

_No immediate, widespread threat, the government says. The companies carrying your payments are upgrading anyway, and they've said what's on your side._

### Do you need to do anything about the AI encryption warning?
<!-- published: 2026-12-02 -->

On December 2, the Office of the National Cyber Director, the NSA and CISA issued [a joint statement](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) saying American AI companies "have disclosed discoveries that impact the security of some cryptography currently in use." Cryptography here is the math that scrambles card numbers, logins and messages as they cross the internet. The agencies' assessment is that the advances "do not present an immediate and widespread threat to that cryptography," but they want industry and government to "expeditiously upgrade."

On December 5, Anthropic and OpenAI [explained where it came from](https://www.anthropic.com/news/joint-statement-cryptography). While testing unreleased models, their researchers "separately found weaknesses in some of the cryptography that protects the internet." They say the weaknesses "are in the underlying mathematics" and "do not affect NIST's post-quantum standards." Post-quantum cryptography (PQC) is the newer encryption standardized by NIST, the US standards agency, which Stripe describes as "designed to resist attacks by quantum computers." Both companies are bringing their own move to it forward to the first half of 2027.

The companies your money runs through are moving too. On December 2, nine companies including Amazon, Apple, Google, Microsoft and OpenAI said they [strongly support the government's guidance](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography). On December 3, Stripe [said it expects](https://stripe.com/blog/pqc) to support post-quantum key exchange "for compatible clients" across its dashboard and API by December 31, 2026, and has "no indication of any impact on Stripe's systems or user data." The same day, Cloudflare [moved its target](https://blog.cloudflare.com/project-quantum-leap/) for being fully post-quantum from 2029 to 2027.

My read: most of this reaches you through updates, if you let them in. Stripe says "most modern operating systems, browsers, and cryptographic libraries automatically use PQC," but "integrations that rely on older or out-of-date software might need updates to support PQC." I'd look first at the old laptop that never restarts.

For vendors you can't see inside, CISA, Australia's cyber agency and the NSA published [questions to ask your vendors](https://www.cisa.gov/resources-tools/resources/post-quantum-questions-ask-your-vendors) in November, with small and medium businesses among the intended readers.

![Diagram: how the encryption warning reaches a small business. On December 2, US agencies said AI companies disclosed discoveries that impact some cryptography in use, with no immediate and widespread threat. From December 2 to 5, Anthropic and OpenAI set the first half of 2027 for their own systems, Stripe set December 31, 2026 for post-quantum key exchange on its dashboard and API, and Cloudflare moved its fully post-quantum target from 2029 to 2027. The owner's part: keep devices and software current with automatic updates, start with tools that move money or handle private data, and ask those vendors about their post-quantum plans.](/newsletter/3/encryption-fix-chain.png)

> **What to do this week**
> - Turn on automatic updates on every laptop, phone and tablet the business uses, and restart the ones with updates waiting. Stripe's advice includes enabling "automatic updates where possible."
> - List the tools that move money or hold customer details: bank, card processor, store, accounting, booking. Stripe: "If a system handles proprietary data or moves money, prioritize it."
> - Ask those vendors when they'll support post-quantum encryption and whether you need to change anything. The prompt below writes that email. On Cloudflare? Its dashboard shows how much of your traffic is post-quantum encrypted.

<!-- share -->

## Quick hits

#### Marketing

<!-- published: 2026-12-02 -->
**Meta may limit reach for unlabeled realistic AI posts.** Meta's [AI disclosure rules](https://transparency.meta.com/enforcement/taking-action/transparency-for-ai-generated-media), updated December 2, require people to disclose when they post "a photorealistic image or video, or realistic-sounding audio, that was digitally created or materially edited using AI." In its words, "Unlabeled content and accounts that require disclosure may become ineligible for recommendations until a label is added." Non-photorealistic content, "such as cartoons, digital art, animations," and "content with only minor AI-assisted edits" don't need disclosure. **For you:** if your product shots are AI-made and look real, add the label when you post.

#### Money

<!-- published: 2026-12-01 -->
**Orders from AI channels at Shopify stores jumped over Black Friday.** Shopify [said on December 1](https://www.shopify.com/news/bfcm-data-2026) that over the Black Friday Cyber Monday weekend, "AI-driven traffic to Shopify merchant storefronts was up 5.8x, and orders from AI channels were up 6.6x from 2025." It gives no underlying counts and says its data "is unaudited and is subject to adjustment." **For you:** ask a couple of AI assistants for what you sell, and see whether your products come up and how they're described.

#### Tools you use

<!-- published: 2026-12-02 -->
**Faster live translation in Google Translate.** On December 2, Google said [its new live translation model](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/) is rolling out "globally in the Google Translate app on Android and iOS (works with any headphones)." Google says it cuts the wait before translation starts nearly in half across more than 70 languages, and gives no price. **For you:** if customers or staff speak a language you don't, try it before you need it at the counter.

#### Rules and risks

<!-- published: 2026-12-02 -->
**Google's scam ad tips include one for your own accounts.** Google [said on December 2](https://blog.google/products/ads-commerce/how-to-spot-scam-ads/) that Gemini helped it block "over 99%" of policy-violating ads before they were shown in 2025, by its own count. One of its tips is passkeys (sign-ins without a password), which "won't work on a fake or lookalike site." **For you:** turn on passkeys wherever your business accounts offer them, starting with email and payments.

## Repo of the week: Paperless-ngx

Paperless-ngx is a free, community-supported document manager that, in its README's words, "transforms your physical documents into a searchable online archive." Think receipts, contracts and letters out of the filing box.

**Setup:** medium. The README's easiest route is Docker Compose (a standard way to install server software), with an install script for a quick start and guides in the documentation. If Docker means nothing to you, hand the link to whoever does your IT. **Cost:** free (GPL-3.0 license); you supply the computer it runs on. Mind the README's warning: it "should never be run on an untrusted host" because "information is stored in clear text without encryption," and it calls a local server with backups the safest setup. We read the docs, haven't run it. [paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx)

## Prompt of the week: ask your vendors about security

For when you know you should check on the tools that hold your money and data, but don't know what to ask.

```
I run a small business. I want to check that the software and services I depend on are keeping their security up to date, starting with the ones that matter most.

Details:
- My business: [what you do, and how many people work there]
- Tools and services I use: [list them, e.g. card reader and point of sale, online store, online banking, accounting software, email, website host, booking app]
- Which of these move money: [names]
- Which of these hold customer details: [names]
- Devices we use: [e.g. 3 laptops, 2 phones, 1 tablet at the counter]
- Are automatic updates on: [yes / no / not sure, for each device]
- Who looks after our tech: [me / a staff member / an outside IT person]

Write:
1. My tools ranked by how much it would hurt if their data got out or their payments were tampered with, with one line on why for each.
2. A short, polite email (under 150 words) I can send to the highest-ranked vendors, asking whether their service supports post-quantum encryption (newer encryption built to resist attacks by quantum computers), when they expect to finish, and whether I need to update or change anything on my side.
3. A plain-words checklist of what I can do myself on our devices.

Don't guess what any vendor already does. Where you don't know, say so, and write [ASK ME] where a detail is missing.
```

What one run with made-up details gave back:

> A note first: I don't know what any of your vendors currently do about security or post-quantum encryption, and I haven't guessed. The ranking below is based only on what you told me about money and customer details. You didn't name the specific products or vendors, so I've written [ASK ME] where that matters.
>
> Ties are close, so treat 2 to 5 as one group of high priority.
>
> You don't need to change your own settings for post-quantum encryption right now. Wait for the vendors' replies, and follow their instructions if they ask you to do something.

## From Wex Advisory

Knowing which tools hold what is also where useful AI starts. For RECO, a two-founder brand, we built a live dashboard that, in co-founder Nolan Weiss's words, "brings our CRM, marketing, financials, and daily tasks and reminders into one clear view," with AI agents that flag actions for the founders. Since July 2026, by the dashboard's count in October, the agents flagged 488 actions. The founders approved and acted on 102, turned down 8, and estimate it gives them back 5+ hours a week. [See the RECO case](https://www.wexadvisory.com/work).

To find which jobs in your business are worth handing to AI first, try the [free AI audit](https://www.wexadvisory.com/audit?from=newsletter). It works only from public information and what you tell it, "so there are no logins, no data exports and no access to your systems." The form takes about two to three minutes, and you get a PDF with the workflows worth automating ranked by estimated annual savings.

Thanks for reading. See you next Tuesday.

Max
