---
title: "Plus addressing in Gmail: the free trick to catch who leaks your email"
date: "2026-06-23"
updated: "2026-12-06"
excerpt: "Add +anytag to your Gmail address and every variant still reaches your inbox. Give each signup a unique tag to see which company leaked or sold your email."
author: "Email Unsubscriber Team"
categories: ["Guides"]
tags: ["gmail", "plus-addressing", "subaddressing", "email-privacy", "email-alias"]
cover: "/blog/covers/plus-addressing-gmail.webp"
coverAlt: "Flat vector illustration of a cream envelope labeled 'you+shop' with tagged address cards fanning out, a magnifying glass over the one card leaking small spam envelopes, a SOLD tag, and a sorting funnel."
featured: false
draft: false
readiness: "Ready for review"
faq:
  - question: "What is plus addressing in Gmail?"
    answer: "Plus addressing lets you add a plus sign and any tag to your Gmail username, like jane+shop@gmail.com. Gmail ignores the tag, reads the base address, and delivers the message to your normal inbox. You never open a second account. The tag rides along as a label you chose, so you can filter on it or use it to track where mail came from."
  - question: "Does Gmail plus addressing really work?"
    answer: "Yes. Google's own Gmail tips page tells users to add a plus sign and any word before the @ sign, and says messages sent to your current address or any variation with the plus sign all arrive in your current inbox. It is a built-in feature, not a hack, and it costs nothing. The only catches are that a few signup forms reject the plus sign, and the tag does not hide your real address from anyone who reads it."
  - question: "How do I find out who sold my email address?"
    answer: "Give every company its own tagged address, such as you+netflix@gmail.com for one service and you+chase@gmail.com for another. Every variant lands in your inbox as normal. When marketing or spam starts arriving addressed to one specific tag, the company you gave that tag to either leaked, sold, or lost your address. The tag names the leaker for you."
  - question: "Does Outlook support plus addressing?"
    answer: "Microsoft 365 and Exchange Online support plus addressing and enable it by default, per Microsoft's documentation. Consumer Outlook.com is less consistent: mail to a tagged address may arrive, but Microsoft rejects a plus address when you try to register it as a formal alias. Test a tagged address by mailing yourself before you rely on it for a real signup."
  - question: "Does iCloud support plus addressing?"
    answer: "Apple does not officially document plus addressing for iCloud Mail, and user reports are mixed: some tags deliver, others bounce. Do not assume it works without testing. Apple's official privacy tool is Hide My Email, which generates a separate forwarding address rather than tagging your real one. If you want reliable tagging, Gmail and Fastmail are safer bets."
  - question: "Can spammers remove the plus tag from my email?"
    answer: "Yes. Your real address sits in plain sight before the plus sign, so anything after it can be stripped programmatically. A list broker who wants your clean base address can delete the tag and recover jane@gmail.com from jane+shop@gmail.com. Plus addressing is good at telling you who leaked your address; it does not stop a determined seller from cleaning the tag off first."
  - question: "Why do some websites reject the plus sign in emails?"
    answer: "Some signup forms use overly strict validation that wrongly flags the plus sign as an invalid character, even though it is legal in an email address. Fastmail notes this and offers subdomain addressing as a workaround. On Gmail you can fall back to dots, since Gmail ignores them, or use a real forwarding alias for sites that refuse the plus."
  - question: "Is plus addressing the same as an email alias?"
    answer: "No. Plus addressing tags your one real address and does not conceal it. A masked email alias is a separate forwarding address that hides your true one and can be switched off when a sender turns spammy. Plus addressing is the free, built-in diagnostic tier; forwarding aliases and burner addresses are stronger tools when you need real concealment."
---

<!--
cover-generation-prompt

Paste the block below (Style, then Subject) into your image generator. The style
portion is copied verbatim from website/.design/DESIGN.md section 14.10 — do NOT
tweak it. Only the Subject line is tailored per post. Keep the Subject to a few
sentences and do not re-describe the style.

Flat vector editorial illustration in one strict house style. Match the attached reference cover exactly if one is provided.

HARD RULE — obey above all else: ABSOLUTELY FLAT. No shadows of any kind — no drop shadow, no soft ambient shadow beneath objects, no inner shadow, no glow, no gradient, no soft background blobs behind the cluster. Every fill is one solid flat color; all objects float on one flat solid teal canvas.

Text: legible words are allowed where they meaningfully label an object (e.g. the word on an unsubscribe button). Keep any text short, correctly spelled, and drawn in dark teal on a cream or teal label. Where a word is not needed, default to 3–5 wavy squiggle lines or solid bars instead — do not fill every surface with text.

Technique: hand-drawn feel with a subtle organic line wobble; bold uniform outline on every shape — same chunky-marker thickness everywhere, inner details included; 2D frontal orthographic; objects float on a flat plane — no ground line, no perspective, no 3D.

Palette — only these five colors, nothing else: background solid pale mint teal #99f6e4 (full bleed, one flat fill — this lock matters most); outlines deep pine teal #115e59 (every contour and every decorative mark); primary fill bright teal #2dd4bf; secondary fill deep teal #0d9488; cream #faf6ed ONLY for paper / screen / label surfaces (the sole non-teal color). No other hues. No gradients, texture, grain, or noise.

Composition: 5–12 simplified friendly objects, rounded chunky proportions, clustered asymmetrically at varied scale — one or two hero objects plus medium and small ones. Objects overlap each other and bleed slightly off the frame edges. Keep the hero inside the middle 60% of the frame (sides get cropped by card ratios). Leave breathing room; season gaps with 5–8 small fillers — 4-point outline stars, tiny solid dots, short parallel sparkle strokes, small outline circles, small plus signs — all in the outline teal.

Objects: no human faces or people. No brand-accurate logos or devices — a laptop is three rounded rectangles, not a real MacBook. Avoid stock clip-art clichés (spy hats, incognito sunglasses, generic lightbulbs) unless the Subject names them.

Canvas: 1200×630, full bleed, no border, no framing, no logo, no watermark, no caption.

Forbidden: logos, watermark, caption, misspelled or garbled words, gradients, drop shadows, soft/ambient shadows, inner shadows, glows, soft background blobs behind the cluster, 3D, perspective, isometric, depth of field, photorealism, pixel art, low-poly, anime, watercolor, painterly, brush texture, grain, noise, emoji, stock clip-art, human faces, colors outside the teal + cream palette.

Subject: A single cream envelope as the hero, its address label reading a short tag like "you+shop" in dark teal. Fanning out from it, several smaller cream address cards each carry a different short plus tag (squiggle lines stand in for the rest). A cream magnifying glass hovers over the one card that is leaking a little swarm of small teal spam envelopes, and a tiny cream "SOLD" tag hangs off that leaking card. A cream funnel sorts a couple of tagged envelopes down into two labeled cream folders below. Scatter small teal plus signs, four-point outline stars, and dots through the gaps.
-->

You handed a store your email for ten percent off, and three weeks later a company you have never heard of is mailing you every morning. You want to know who passed your address around. Gmail has a free feature built in that answers that question, and setting it up takes about ten seconds.

> Plus addressing lets you add a plus sign and any tag to your Gmail username, like `you+netflix@gmail.com`, and every variant still lands in your normal inbox. Give each signup its own tag. When spam hits one tag, you know which company leaked or sold your address. It is free and built in, and it does not hide your real address.

## What is plus addressing in Gmail?

Plus addressing is a Gmail feature that treats everything between a plus sign and the @ symbol as a label the provider ignores when it delivers your mail. Your address is `jane@gmail.com`. You hand a shop `jane+shop@gmail.com`. Gmail strips the `+shop`, reads `jane@gmail.com`, and drops the message straight into your inbox. You never create a second account and you never check a second place.

The industry name for this is subaddressing, and it predates Gmail. [RFC 5233](https://www.rfc-editor.org/rfc/rfc5233.html), published in January 2008, defines it as "the practice of augmenting the local-part of an address with some 'detail' information in order to give some extra meaning to that address," with the plus sign as the usual separator. The tag you add is arbitrary, so `jane+cats`, `jane+2026taxes`, and `jane+that-one-forum` all reach you the same way. Google documents the trick on its own [Gmail tips page](https://support.google.com/a/users/answer/9308648): add a plus sign and any word before the @ sign, and "messages sent to your current address or any variation with the plus sign, all arrive in your current inbox."

Because you choose the tag, it doubles as a name badge for whoever mails you. Anything addressed to `jane+shop@gmail.com` came from that shop, or from someone the shop handed your address to. That is the whole trick: a free forensic trail baked into an address you already own.

## How do you use plus addressing to catch who leaked your email?

Give every company its own tag, then watch which tags start receiving mail they should not. Here is the routine, start to finish.

1. **Pick a tag that names the sender.** Use something you will recognise later: `you+netflix`, `you+chase`, `you+reddit`. Keep it short and lowercase so a form does not choke on it.
2. **Sign up with the tagged address.** Type `you+netflix@gmail.com` into the registration field instead of your bare address. Everything the service sends still reaches your inbox.
3. **Add a Gmail filter, if you want tidiness.** Click **Show search options** in the search bar, put `you+netflix@gmail.com` in the **To** field, then **Create filter** and pick a label, [the same flow Gmail Help describes](https://support.google.com/mail/answer/6579). Now mail from that service sorts itself.
4. **Watch for a tag that gets the wrong mail.** The day a discount-code blast or a straight-up spam message arrives addressed to `you+shop@gmail.com`, you have your answer. The shop either sold your address, traded it, or leaked it in a breach.
5. **Act on the leaker.** Unsubscribe from that sender, stop trusting it with a real address, and consider whether anyone else on your list deserves the same scrutiny.

The outcome is a labelled audit trail. Over a few months you build a quiet record of which companies keep your address to themselves and which ones let it wander. If you want the numbers on why that address is worth passing around in the first place, we broke down [what your email address is actually worth](/blog/what-is-your-email-address-worth) in a separate piece.

## Which email providers support plus addressing?

Gmail is not the only provider that reads the tag and ignores it. Support varies, and two of the big consumer services are shakier than their reputations suggest.

| Provider | Plus addressing (`+tag`) | Notes |
|---|---|---|
| Gmail | Yes | Also ignores dots in the username. [Documented by Google](https://support.google.com/a/users/answer/9308648). |
| Fastmail | Yes, automatic | No setup needed; offers subdomain addressing as a fallback for picky forms. |
| Microsoft 365 / Exchange Online | Yes, on by default | [Documented by Microsoft](https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/plus-addressing-in-exchange-online); an admin can switch it off org-wide. |
| Outlook.com (personal) | Inconsistent | Mail to a tag may arrive, but a `+` address cannot be saved as a [named alias](https://support.microsoft.com/en-us/office/add-or-remove-an-email-alias-in-outlook-com-459b1989-356d-40fa-a689-8f285b13f1f2). Test first. |
| iCloud Mail | Undocumented | Apple publishes nothing on it; reports are mixed. [Hide My Email](https://support.apple.com/guide/icloud/what-you-can-do-with-icloud-and-hide-my-email-mme38e1602db/icloud) is the official tool. |

A few details the table flattens. [Microsoft's Exchange Online documentation](https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/plus-addressing-in-exchange-online) says plus addressing "is enabled by default," and describes the fallback: when Exchange cannot resolve `sean+newsletter@contoso.com` to a mailbox, it tries again without the plus and tag and delivers to `sean@contoso.com`. Consumer Outlook.com runs on the same Exchange backend, but Microsoft's alias rules say an alias "can only contain letters, numbers, dot (.), underscore (\_) or dash/hyphen (-)", so a tagged address will not save as a named alias in account settings, and behaviour there is worth verifying before you lean on it. Fastmail needs no configuration for either scheme: "you don't need to set up anything extra to receive mail at plus or subdomain addresses," per [Fastmail's help centre](https://www.fastmail.help/hc/en-us/articles/360060591053-Plus-addressing-and-subdomain-addressing). Apple sits at the far end. It publishes nothing about iCloud plus addressing, some users see tags deliver and others get bounces, and its documented answer to this problem is [Hide My Email](https://support.apple.com/guide/icloud/what-you-can-do-with-icloud-and-hide-my-email-mme38e1602db/icloud), an iCloud+ feature that generates unique random addresses forwarding to your real inbox rather than tagging it.

Bottom line: if you want a reliable free tag, use Gmail or Fastmail. On Outlook.com or iCloud, mail yourself a tagged address and confirm it lands before you trust it with a signup.

## What are the Gmail-specific dot and plus rules?

Gmail ignores dots as well as tags, which gives you a second free trick. According to [Google's support documentation](https://support.google.com/mail/answer/7436150), `johnsmith@gmail.com` and `j.o.h.n.s.m.i.t.h@gmail.com` are the same address and reach the same inbox. Sprinkling dots changes nothing about delivery.

That matters for three reasons. First, you can combine the rules: `j.o.h.n+shop@gmail.com` still lands in `john@gmail.com`. Second, the dot rule stops at consumer Gmail. Google adds a warning on the same page: "If you use Gmail through work, school, or other organization (like yourdomain.com or yourschool.edu), dots do change your address." Third, most other providers treat dots as significant, so `j.o.h.n@fastmail.com` is not the same mailbox as `john@fastmail.com`. Do not carry the Gmail habit over to another service and assume the mail will find you.

## Do some websites reject the plus sign?

Yes, and it is the most common annoyance with the whole technique. A plus sign is perfectly legal in an email address, but plenty of signup forms use lazy validation that flags it as invalid and refuses to submit. Fastmail flags this directly, noting that addresses with a `+` "are incorrectly considered invalid by some websites."

You have three workarounds when a form rejects the plus. On Gmail, fall back to the dot trick and give that particular site a dotted username instead. On Fastmail, switch to subdomain addressing, which slots the tag before the domain rather than after the local part. For anything you genuinely want to keep at arm's length, skip the tag entirely and use a real forwarding alias, which we get to below.

## What plus addressing can't do

Plus addressing is a smoke detector, not a lock. It tells you when something is wrong; it does not keep the intruder out. Four limits matter before you rely on it.

**It does not hide your real address.** Your base address sits in plain sight, right before the plus sign. Anyone reading `jane+shop@gmail.com` can see that `jane@gmail.com` is the real target. This is not anonymity, and treating it as such will burn you.

**A determined seller can strip the tag.** Because the base address is recoverable, a list broker who wants a clean file can delete everything from the `+` to the `@` and sell `jane@gmail.com` on its own. So the very spam you were hoping to trace sometimes arrives at your bare address instead, with the tag already scrubbed off. US law draws one line here, though it only bites after you act: the FTC's [CAN-SPAM compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) says that once people have told a sender they want no more messages, the sender "can't sell or transfer their email addresses, even in the form of a mailing list."

**It is receive-only.** Microsoft states it outright for Exchange Online: users "cannot send emails from plus addresses." Treat a tag as a label on incoming mail and nothing more.

**It does not reduce your mail.** Every tagged variant still pours into your one inbox. The tag labels the flood; it does not slow it. You keep getting a sender's mail until you unsubscribe, no matter how clever the tag was. That is the same wall [masked forwarding aliases run into](/blog/masked-email-aliases-explained), and the reason a tag alone never quiets an inbox.

## Plus addressing vs aliases vs burner emails: which should you use?

Think of these as three tiers of the same idea, compartmentalising your identity so one leak does not spill onto everything else.

**Plus addressing is the free built-in tier.** It costs nothing, needs no new account, and gives you a diagnostic trail. Use it to label signups and catch leakers. Its weakness is that it hides nothing and stops nothing.

**Forwarding aliases are the concealment tier.** A [masked email alias](/blog/masked-email-aliases-explained) is a separate randomly generated address that forwards to your inbox and never reveals your real one. When a sender turns spammy, you switch the alias off and the mail dies at the relay. That is a real off switch a plus tag cannot offer.

**Burner addresses are the throwaway tier.** A [burner email](/blog/burner-email-address) is a disposable inbox for a one-time download or a sketchy signup you never want to hear from again. You use it once and abandon it.

Start with plus addressing because it is free and instant. Reach for a forwarding alias when you want to actually cut a sender off, and a burner when you never wanted the relationship in the first place.

## What to do once you know who leaked your address

Finding the leaker is step one; getting off the list is step two, and plus addressing does not do the second part. The tag tells you a company sold or lost your address. It does nothing to stop that company, or the dozen it sold you to, from mailing you tomorrow. For that you have to unsubscribe for real, from every sender already sitting in your inbox before you ever started tagging.

Doing that by hand across years of accumulated senders is slow, and some footer links carry their own risk. [Email Unsubscriber](https://app.email-unsubscriber.com) scans your Gmail or Outlook in your own browser, lists every subscription sender, and fires the real one-click opt-out wherever the sender supports it. The scan runs on your device, and we never read, analyze, or monetize your email content. It is [free](/#pricing), funded by optional donations, with nothing to cancel afterward. If your inbox is already buried, start by [mass-unsubscribing from the senders flooding you now](/blog/mass-unsubscribe-gmail), then let plus tags flag any new leaker that shows up.

Use the two together and your inbox stays quiet for two reasons at once: you can see exactly who betrays your address, and the senders already on your list have been told to stop. A plus tag is the alarm. Unsubscribing is what actually turns the noise off.
