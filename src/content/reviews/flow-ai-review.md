---
# DRAFT — waits for Zakir's go. Not built, not in the sitemap, not on /reviews/.
# To publish: read every number against `sources`, decide on `rating` (1–5, or
# leave it out), set draft: false and the date to the publish day, then build,
# check, deploy and run IndexNow.
title: "Flow AI Review: 621 LinkedIn Invites From Two Real Campaigns"
metaTitle: "Flow AI Review: 621 LinkedIn Invites, Real Numbers"
description: "I bought Flow on AppSumo for $149 and ran two LinkedIn outreach campaigns with it. My real numbers, what it does well, what broke, and who should skip it."
date: 2026-12-18
kind: third-party
product:
  name: "Flow AI"
  url: "https://chooseflow.ai"
  category: "LinkedIn outreach"
  applicationCategory: "BusinessApplication"
  operatingSystem: "Web"
verdict: "Good at the reach part of LinkedIn outreach, and my own AI agents can run it. It will not sell for you: both my campaigns ended with zero sales."
howIGotIt: "I bought Flow AI on AppSumo on 27 September 2026, License Tier 2, for $149 one time, paid with AppSumo store credit. There is no monthly fee."
keyword: "flow ai review"
sources:
  - "context finances/ltd-purchases.md (Flow AI, License Tier 2, activated, bought 2026-09-27)"
  - "context finances/monthly-review-2026-09.md + cashflow/systems.md (Flow AI LTD $149, paid with AppSumo credit, no monthly fee)"
  - "context results/ledger.md B-012 (JuggleHire Self-Hosted campaign, 51 days, stopped 2026-11-20: 278 invited, 117 accepted 42%, 32 replied, 16 positive of which 13 one-word, 15 calls offered, 0 booked, 0 licences; 'Reach worked; trust and the step after yes did not')"
  - "context snc/research/own-data-who-activates-2026-12-13.md (S&C campaign 21 Nov–13 Dec: 343 invited, 60 accepted, 11 replied, 6 positive, 52 got the link, 2 humans clicked, 0 signups; link scanners)"
  - "context zakir/monthly-review/campaign-2026-10/linkedin-flow.md (Oct audit: invites without a note; 384 profile visits and 125 likes; 63 invites logged withdrawn after 14 days, 55 still pending on LinkedIn, 6 accepted after; 23–25 Oct Flow API change blocked 12 follow-ups up to ~2.5 days; monthly LinkedIn search allowance used up, finding locked until 1 Nov; no warning, restriction or checkpoint on any seat)"
  - "context zakir/decision-log.md 2026-11-23 (Flow limits: 100 invites a week per seat, 15 a day, 5 an hour; AppSumo plan finds 100 emails a month; invite lands ~3.0 days after a lead is added) and 2026-11-28 (A-Leads bought for email because Flow finds 100 a month)"
  - "context zakir/product-status-2026-12-17.md + lomeyo/company-backbone.md (Flow is still the shared LinkedIn outreach tool on 17 Dec; S&C campaign paused 13 Dec)"
  - "context zakir/monthly-review/campaign-2026-10/linkedin-flow.md §3 (every reply answered the same day or next morning; one-word replies such as Sure, Yes) and §6 (hand refill used 400 search rows)"
  - "context lomeyo/ai-native-progress.md (agents read Flow replies and invites over its MCP)"
draft: true
---

## The short answer

Flow is a LinkedIn outreach tool. It finds people, sends connection invites at
a safe pace, and sends your messages. It also has an MCP server, so an
AI agent can drive it. That is how I use it: my own agents in Claude Code read
the replies and send the follow-ups through Flow.

It did the reach part well. On my first campaign, 42% of the people I invited
accepted. What it cannot do is make people buy. Both of my campaigns ended with
zero sales. Looking back, the gaps were trust in my offer and what happened
after someone said yes, not the tool.

## My numbers

I ran two campaigns. The numbers are across all the LinkedIn seats on my plan.

| | Campaign 1 | Campaign 2 |
|---|---|---|
| What I sold | JuggleHire Self-Hosted licence | Schedule & Chill (free) |
| Dates | 30 Sep to 20 Nov 2026 | 21 Nov to 13 Dec 2026 |
| People invited | 278 | 343 |
| Accepted | 117 (42%) | 60 (17%) |
| Replied | 32 | 11 |
| Positive replies | 16 | 6 |
| Result | 0 calls booked, 0 licences | 0 signups |

Two things stand out.

- **Positive rarely meant ready to buy.** 13 of the 16 positive replies in
  campaign 1 were one word, like "Sure" or "Yes". I offered 15 calls. Nobody
  booked one.
- **People did not click.** In campaign 2, 52 people got the signup link. Only
  2 real people clicked it. The other "visits" were link scanners that opened
  the link within a minute of each message.

## What works

- **Safe pacing, built in.** Flow caps each seat at 100 invites a week, 15 a
  day and 5 an hour. In my October audit no seat had a warning, a restriction
  or a security check from LinkedIn.
- **It warms people up.** Its autopilot also visits each profile and likes a
  recent post. In October that was 384 profile visits and 125 likes.
- **An AI agent can run it.** Through the MCP server my agents list leads, read
  replies and schedule follow-ups. Every reply got an answer the same day or
  the next morning. I did not have to build a LinkedIn integration myself.
- **One price, no monthly fee.** $149 once, on AppSumo.

## What goes wrong

- **Invite state you cannot fully trust.** My Flow campaign withdrew invites
  not accepted after 14 days. In October it logged 63 invites as withdrawn,
  but LinkedIn still showed 55 of them as pending, and 6 of the 63 people
  accepted later.
- **The API changed under me.** On 23 October Flow moved scheduled messages to
  a new queue and removed the tool my agent used. 12 follow-ups were stuck for
  up to two and a half days until I changed my code on 25 October.
- **Searches run out.** In October both seats used up the month's search
  allowance, partly my own fault (one hand refill used 400 rows), so finding
  new people stopped until 1 November.
- **Slow on purpose.** A person you add waits about 3 days before the invite
  goes out. Good for the account, slow for a test.
- **Few emails.** My plan finds 100 email addresses a month. For email
  outreach at any volume I had to buy a separate tool.

## Who should buy it

- You want LinkedIn outreach that your own AI agent runs, not a dashboard you
  click every day.
- You will send a few hundred invites a month and want a fixed, one-time price.
- You already know your offer works when people hear it. Flow brings you to the
  conversation. It does not win it.

## Who should skip it

- You need email addresses in bulk. Use a data tool built for that.
- You need exact numbers on every invite, every day.
- You hope the tool itself will create demand. My two campaigns show it will
  not.

## Would I buy it again

Flow is still part of my marketing system today, almost three months after I
bought it. For $149 once, it put me in front of 621 people on LinkedIn. 177 of
them connected and 43 replied. The sales did not come, and that is a lesson
about my offers more than about the tool.
