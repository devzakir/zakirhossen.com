---
# DRAFT — waits for Zakir's go. Not built, not in the sitemap, not on /reviews/.
# To publish: read every number against `sources`, set draft: false and the
# date to the publish day, then build, check, deploy and run IndexNow.
title: "Schedule & Chill Review, From the Person Who Built It"
description: "I built Schedule & Chill, a free scheduler your AI tools post through. What works, what does not yet, who should skip it, with real usage numbers."
date: 2026-12-18
kind: own
product:
  name: "Schedule & Chill"
  url: "https://schedulenchill.com"
  category: "Social media scheduler"
  applicationCategory: "BusinessApplication"
  operatingSystem: "Web"
verdict: "A free scheduler built for people who post from an AI tool. It is strong on TikTok and YouTube video and weak if you need Instagram or Facebook today."
keyword: "schedule and chill review"
sources:
  - "context snc/marketing.md (positioning: free social media scheduler your AI tools can post through; LinkedIn's own scheduler is a human-only UI)"
  - "context snc/platform-approvals.md (channels: 5 free + X $9/month add-on, verified 2026-11-16; LinkedIn Page, Facebook, Instagram, Pinterest waiting on review, state 2026-12-17)"
  - "context snc/research/own-data-who-activates-2026-12-13.md (449 signups in 90 days; 6,019 posts in 30 days, MCP 4,270, API 1,489, web 187, video 5,187; TikTok + YouTube 75% / 63%; Nov 45%; top 20 users; 31 asked for Instagram; 0 paying, X add-on 9 checkouts 0 paid; 3 of 6 positive editors do not own the upload; YouTube Studio's free scheduler is enough for 1–2 channels)"
  - "context snc/studio-offer-2026-12.md ($99/month Studio sold by hand since 13 Dec; YouTube 100 uploads a day for the whole app, 90+ on 11 of 15 days 28 Nov–12 Dec; TikTok about 15 posts per account in 24 hours; 10 YouTube uploads per channel and 20 per user a day)"
  - "context snc/youtube-quota-filing-steps-2026-12-15.md + zakir/decision-log.md 2026-12-13 (file Google's quota form, 100 → 1,000 a day)"
  - "context zakir/product-status-2026-12-17.md ($0 MRR; Meta decision expected ~30 Dec; YouTube limit increase requested)"
  - "context lomeyo/company-backbone.md (founder channels: brand agent posts through the S&C scheduler, 17 Dec)"
  - "live https://schedulenchill.com/pricing read 2026-12-18 (Beta plan: 500 posts a month, 10 channels, 200 MB per video)"
  - "src/data/content.ts projects (on the official MCP Registry since September 2026; REST API with the same capabilities as the dashboard)"
draft: true
---

## The short answer

Schedule & Chill is a free social media scheduler that your AI tools can post
through. You can use the dashboard like any other scheduler. But it was built
so that Claude Code, Cursor or any other MCP client can write a post, attach a
video and schedule it for you.

That is how most people use it. In the 30 days to 13 December 2026, users
published 6,019 posts. Only 187 of them, 3%, came from the web dashboard. The
rest came through the MCP server (4,270) or the REST API (1,489).

If you post video to TikTok and YouTube and you already work with an AI tool,
try it. If you need Instagram or Facebook today, skip it for now.

## Why I built it

LinkedIn has its own free scheduler, and so does YouTube Studio. But they are
made for a person clicking buttons. An AI agent cannot click them.

I build all my software with AI coding agents. I wanted the same agent that
drafts a post to also schedule it, without me copying text into another app.
So I built a scheduler around an MCP server and a full REST API. My own brand
agent posts to my channels through it.

## The numbers so far

These come from the production database on 13 December 2026. Suspended, admin
and internal accounts are left out.

| | |
|---|---|
| Real signups in the last 90 days | 449 |
| Posts published in the last 30 days | 6,019 |
| Share of those posts that were video | 86% |
| Posts from the MCP server | 4,270 |
| Posts from the REST API | 1,489 |
| Posts from the web dashboard | 187 |
| Paying customers | 0 |

The last line is honest. Schedule & Chill is free during its Beta. The only
paid item on the pricing page is the X add-on at $9 a month, because X charges
for every post. Nine people started that checkout. None finished it. Since
13 December I also offer a $99 a month plan, by hand, to the few users who
hit the free limits.

## Who it works for

The people who stay are clear in the data. Users who connect both TikTok and
YouTube do best: 75% of them publish a first video within 14 days, and 63%
have posted in three or more different weeks.

Of the 20 most active users in the last 30 days:

- 12 run faceless or clip channels, often 2 to 6 channels each.
- 3 are app founders who post the same video to TikTok and YouTube.
- 2 are solo creators, 2 are small businesses, and 1 is a developer posting to
  LinkedIn by API.
- All 20 post only through an AI tool or the API. None of them use the web
  dashboard to post.

It is getting better at the first step, too. Of the people who signed up in
November, 45% published a video within 14 days.

## What it does

- Posts to LinkedIn (personal profiles), YouTube, TikTok, Bluesky and
  Mastodon for free. X is a $9 a month add-on.
- An MCP server for Claude Code, Cursor and other MCP clients. It has been
  listed on the official MCP Registry since September 2026.
- A REST API with the same features as the dashboard.
- A media library for images and video that your AI tool can use.
- Schedule a post or publish it now, in your time zone.

The free Beta plan covers 10 connected channels, 500 posts a month and videos
up to 200 MB.

## What does not work yet

This part matters more than the features, so here it is plainly.

- **No Instagram or Facebook yet.** Both are built. They wait for Meta's app
  review, which I submitted on 10 December 2026. 31 users have asked for
  Instagram inside the app.
- **No LinkedIn company Pages or Pinterest yet.** Both are built and wait for
  each platform's approval.
- **YouTube is capped by Google.** The whole app may upload 100 YouTube videos
  a day, shared by every user. Between 28 November and 12 December it used 90
  or more on 11 of 15 days. On top of that, each channel gets 10 uploads a day
  and each user 20. A higher limit needs Google's approval, and I am working
  on that request.
- **TikTok has its own limit** of about 15 posts per account in 24 hours. More
  accounts is the only way past it.
- **It is a one-person product.** I build and support it alone. Bugs get fixed
  fast, but there is no support team.

## Who should skip it

- You need Instagram or Facebook now.
- You edit videos for clients who upload them on their own. Three of the
  editors I reached on LinkedIn were in this spot: the client posts, so a
  scheduler does not help the editor.
- You post to one or two YouTube channels by hand. YouTube Studio's own free
  scheduler may be all you need.
- You never use an AI tool and do not plan to. Any scheduler will do, and a
  bigger one has more networks.

## My take as the maker

I built Schedule & Chill for one job: let an AI agent run the posting. For
people who post video every day from Claude or another AI tool, it already
does that job well, and the data says they keep using it. For everyone who
needs Instagram today, it is not ready, and I would rather say that here than
have you find out after signing up.
