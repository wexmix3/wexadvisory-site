---
number: 2
title: "ChatGPT can now check out at your Shopify store, on by default"
description: "Since November 23, ChatGPT can buy from eligible Shopify stores unless the owner switches it off. Here's who answers when the buyer disputes the order."
date: 2026-12-01
draft: false
---
**Happy Tuesday.** On November 23, Shopify let ChatGPT buy from eligible stores for shoppers, and its own note says no action is needed to keep that on. I wouldn't rush to switch it off. A new way for customers to pay you is worth having if you chose it. What matters is choosing on purpose, and knowing what happens when a buyer says "I never ordered that."

In this issue:
- ChatGPT can now check out at eligible Shopify stores by default, and Shopify changed what you get when a buyer says they didn't authorize it.
- A free agent that waits for your yes, and a prompt to rewrite your refund policy.
- **Plus:** Shopify's AI drafts your chargeback defense, Wishpond warns about its future, and Google adds a search training opt-out.

## The big one

_A shopper's assistant can now finish checkout at eligible Shopify stores, and Shopify has changed what you can show when the buyer disputes the sale._

### Who answers for an order an AI placed at your store?
<!-- published: 2026-11-23 -->

On November 23, Shopify [made agentic checkout available for ChatGPT](https://changelog.shopify.com/posts/manage-whether-ai-agents-can-buy-your-products-for-shoppers-through-chatgpt). It "lets AI agents buy your products for shoppers using your Shopify checkout," and the orders appear in your admin as usual. For eligible stores it's on by default when "Manage for me" or "Automatically enable new channels" is on. Earlier opt-outs still apply.

To qualify, [Shopify's help page](https://help.shopify.com/manual/online-sales-channels/agentic-storefronts/chatgpt) says, a store must sell to customers in the United States (it can be based elsewhere), have products eligible for Shopify Catalog, and have a completed Terms of service, Privacy policy, and Return and refund policy. Shopify says selling in ChatGPT has no fees beyond your standard payment processing fees.

ChatGPT isn't the only one. Meta's Muse, [launched in the UK on November 23](https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/), "can also checkout with Shop Pay from Shopify with supported stores," and Meta says it asks for your go-ahead before making a purchase. On November 24, Walmart [opened its Black Friday deals to Muse](https://corporate.walmart.com/news/2026/11/black-friday-deals-with-meta-muse), where shoppers set spending limits and approve purchases in an Agent Profile. Walmart doesn't say which countries that covers.

The catch comes after the sale. On November 25, Shopify [spelled out the problem](https://changelog.shopify.com/posts/get-more-evidence-for-chargebacks-on-agentic-orders): an AI shopping assistant's order "looks like any other order in your Shopify admin," so if the customer says they didn't authorize the payment, "your own records can't show what the customer set up." Now, for those orders, Shopify automatically adds a Payment authorization record to your chargeback response (your side of the case when a customer asks their bank to reverse a payment). It holds the spending limit the customer set for the assistant, the payment approval recorded at checkout, and the assistant's name when known.

On November 24, [New York's attorney general told shoppers](https://ag.ny.gov/press-release/2026/attorney-general-james-issues-tips-new-yorkers-avoid-holiday-shopping-scams) using an AI tool that can buy for them to "set clear spending limits and purchasing rules" and to "Require human approval before purchases whenever that option is available."

My read: the shopper can set the assistant's limits, and Shopify now puts them in your response when a buyer says they didn't authorize a sale. Your part is the switch and the policies it depends on. Decide whether ChatGPT can check out for you, and make your refund policy say what you'd say at the counter.

![Diagram: how an AI-placed order reaches a Shopify store. The shopper can set a spending limit and approve the purchase. The assistant checks out: ChatGPT through the store's own Shopify checkout, on by default since November 23 for eligible stores set to Manage for me or Automatically enable new channels, and Meta's Muse with Shop Pay at supported stores. The order looks like any other order in the Shopify admin. If the customer says they didn't authorize it, Shopify adds a payment authorization record to the chargeback response with the spending limit, the payment approval at checkout and the assistant's name when known. The owner's switch is in Sales channels, then Agentic, then ChatGPT.](/newsletter/2/ai-order-path.png)

> **What to do this week**
> - In your Shopify admin, go to Sales channels, then Agentic, and click ChatGPT. Decide on purpose whether Agentic checkout stays on. To turn it off while the channel settings say "Manage for me", the help page has you switch to Manual first.
> - Reread your Return and refund policy as a stranger would. Shopify requires it for this, and the prompt below rewrites it in plain words.
> - Tell whoever handles disputes to look for the Payment authorization record on unauthorized-payment chargebacks for AI-placed orders.

<!-- share -->

## Quick hits

#### Money

<!-- published: 2026-11-25 -->
**Shopify's AI now drafts your chargeback defense.** Shopify [said on November 25](https://changelog.shopify.com/posts/get-ai-written-responses-for-every-chargeback-reason) that when a customer disputes a card payment, your response now includes a defense "written for you by Shopify using AI, whatever the reason for the dispute." It's included by default; to leave it out, deselect "Include Shopify-generated insights to strengthen case (recommended)" in the evidence form. **For you:** read the AI's argument before you submit, and fix anything that doesn't match the order.

<!-- published: 2026-11-25 -->
**Wishpond warns about its own future.** The provider of "AI-enabled marketing and sales solutions" [reported third-quarter revenue](https://www.prnewswire.com/news-releases/wishpond-reports-q3-2026-financial-results-and-announces-board-update-302950153.html) of $2,181,498, down from $3,375,653 a year earlier, mainly from selling substantially all of its Viral Loops assets. It reports "a material uncertainty that may cast significant doubt on the Company's ability to continue as a going concern" (doubt it can keep operating), and its forbearance agreement with its senior lender, a promise to hold off, is "scheduled to expire on December 31, 2026." **For you:** if your forms, landing pages or leads live in Wishpond, export a copy now.

#### Your data

<!-- published: 2026-11-30 -->
**Google adds an AI training opt-out for search.** On November 30, Google said [a new setting](https://blog.google/products-and-platforms/products/search/search-services-history-controls/) lets you keep Search Services History on and opt out of having your future activity in Search services, which include Google Search, Maps and Shopping, used to train generative AI models. It's "rolling out globally over the coming months," and the post doesn't say whether work accounts are included. **For you:** if you research suppliers, prices or competitors while signed in to Google, check your Search Services History page once the setting arrives.

## Repo of the week: Nod

Nod is a free, open-source personal agent from the n8n team that runs on your own computer with the AI model you choose. It works across Gmail, Google Calendar, Slack, Notion and the web, and the README's examples include chasing invoices and cancelling trials. It checks each app action and risky website step against your request and your rules, and anything they don't cover waits for your approval.

**Setup:** easy to medium. Install the desktop app (macOS 14 or newer; Windows 11 and Linux in preview), then connect a model and your apps; the README says setup "takes about ten minutes." You need ChatGPT Plus or Pro, or an AI key (an account key from a model provider), and schedules run only while that computer is on. **Cost:** free (Apache 2.0 license). Your model provider bills you directly, and with an AI key Nod shows each task's cost and stops at your monthly limit. It's a research preview whose safety check "is a model's judgement," so I'd keep it away from money until you trust it. We read the docs, haven't run it. [n8n-io/nod](https://github.com/n8n-io/nod)

## Prompt of the week: rewrite your return and refund policy

For when your policy grew by patches and nobody can tell what it promises.

```
I run a small online store. Rewrite my return and refund policy so a customer, or an AI assistant shopping for them, can't misread it.

Details:
- What I sell: [products]
- Where I ship: [countries or regions]
- My current policy: [paste it, or describe it in a few lines]
- Return window: [number of days], counted from [delivery / purchase]
- Items I can't take back: [e.g. custom orders, opened items, final-sale items]
- Who pays return shipping: [me / the customer / depends, and when]
- How refunds go back: [original payment method / store credit], within [number] days of receiving the return
- Damaged or wrong items: [what the customer should do, and by when]

Write:
1. The policy in plain words, under 250 words, with short headings.
2. A three-line summary I can put on every product page.
3. A list of anything in my current policy that contradicts itself or leaves a question unanswered.

Don't add promises I didn't give you. Where a detail is missing, write [ASK ME] instead of guessing.
```

What one run with made-up details gave back:

> You pay return shipping. If your item arrived damaged or we sent the wrong item, we pay.
>
> Email a photo to hello@harborandpine.example within 7 days of delivery. We will send a replacement or a refund, your choice.

## From Wex Advisory

We use the same split, AI proposes and a person decides, with a client. For RECO, a two-founder brand, we built one live dashboard for their CRM, marketing, financials and daily tasks, with AI agents that flag actions for the founders. Since July 2026, by the dashboard's count in October, the agents flagged 488 actions. The founders approved and acted on 102 and turned down 8, and they estimate it gives them back 5+ hours a week. [See the RECO case](https://www.wexadvisory.com/work).

If you want to know which jobs in your business are worth handing to AI first, the [free AI audit](https://www.wexadvisory.com/audit?from=newsletter) takes about two to three minutes to fill in and emails you a PDF with the workflows worth automating ranked by estimated annual savings.

Thanks for reading. See you next Tuesday.

Max
