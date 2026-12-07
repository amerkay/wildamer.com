---
title: 'UK donation platform fees in 2026: what each one really costs your charity (calculator)'
description: I re-checked the tips and fees of the popular UK donation platforms in December 2026 and built a calculator to compare what your charity really gets.
publishedAt: 2025-11-27
updatedAt: 2026-12-07
navigation: false
isFeatured: true
featuredOrder: 1
isComingSoon: false
image: /imgs/article-uk-fundraising-platform-fees/uk-fundraising-platform-fee-calculator.png
imageDark: /imgs/article-uk-fundraising-platform-fees/uk-fundraising-platform-fee-calculator-dark.png
isHideFeaturedImageOnPage: true
tags: [Fundraising, Calculator]
---

::cost-of-donation-platforms-calculator
::

**Updated 7 December 2026, sources checked the same day.** I added Zeffy, PayPal Giving Fund, CAF Donate, Localgiving, Chuffed, JustGiving's Giving Checkout and Plentisome, and JustGiving is now [under investigation](#justgiving-under-investigation-for-its-tips). I'm not affiliated with any platform here except Plentisome, which I built.

**My view: donors happily cover fees, so that extra should pay your costs, not tip a platform.**

Many UK donation platforms charge your charity little or nothing. Instead, they ask your donors for a "tip" on top of every gift, and the platform keeps it. Some also take a cut of your donations or your Gift Aid.

I focus on the UK here, as that's where the 10 charities I worked with operate.

_TL;DR: Use a form where the donor's extra only covers your real costs. That's [Plentisome](https://plentisome.org/?utm_source=wildamer.com&utm_medium=referral) (which I built), a zero-fee platform like Zeffy, or your own GiveWP form._

## Tips at a glance

This is how each platform asks for its tip. Tips marked \* come from my own test checkouts, which are next on my list to re-run.

::donation-platform-table
::

## How does the calculator above work?

It simulates donations based on real data from the charities I work with, then applies each platform's tip and fees. It assumes every donor accepts the suggested tip or fee cover, so it shows the most a platform can collect.

Real donors are pickier. When the "cover the fees" box starts unticked, about half to two thirds of donors tick it ([Salvation Army](https://www.engagingnetworks.net/resources/salvation-army-transaction-fee-coverage/), [GiveCampus](https://support.givecampus.com/hc/en-us/articles/37844967602839-Donor-Covered-Payment-Processing-Fees)).

### Simulation based on 14,000 real donations data

To simulate lost income accurately, I obtained 14k donation records over 12 months from the charities I work with. The distribution looks like this:

| Amount Donated | Count | Percentage |
| -------------- | ----- | ---------- |
| £3-£4.99       | 2,222 | 15.8%      |
| £5-£9.99       | 6,012 | 42.7%      |
| £10-£19.99     | 5,121 | 36.4%      |
| £20-£49.99     | 447   | 3.2%       |
| £50-£99.99     | 88    | 0.6%       |
| £100-£199.99   | 36    | 0.3%       |
| £200-£499.99   | 22    | 0.2%       |
| £500-£999.99   | 3     | 0.02%      |
| £1000+         | 3     | 0.02%      |

## Zero-fee options

- **Zeffy** launched in the UK in October 2025 and charges no platform or card fees ([Zeffy](https://www.zeffy.com/blog/zeffy-launches-in-the-uk-with-a-zero-fee-fundraising-platform)). The donor tip is "our only source of revenue", and Zeffy suggests "about 5% to 20% of the transaction amount". Charities can't remove the prompt or set it to 0%, but donors can pick $0 under "Other" ([Zeffy support](https://support.zeffy.com/zeffy-really-is-free-no-fees-no-catch-4zjir)). If you already use Stripe, "you cannot connect it directly to Zeffy" ([Zeffy support](https://support.zeffy.com/connecting-an-existing-stripe-account)).
- **PayPal Giving Fund** is a registered charity that passes PayPal donations on as grants. It says: "There are no fees when supporters donate in the PayPal app and on PayPal.com" ([PayPal Giving Fund](https://www.paypal.com/uk/paypal-giving-fund/paypal-partner)). Partner sites like GoFundMe may still add their own tip.
- **Beacon CRM** has "0% platform fees on payments", with plans "Starting at £37/mo" ([Beacon pricing](https://www.beaconcrm.org/pricing)). **Donorfy** has "0% transaction fees", from £40/month + VAT ([Donorfy pricing](https://www.theaccessgroup.com/en-gb/crm/sectors/not-for-profit/donorfy-pricing/)). With both, you still pay your card processor.
- **JustGiving Giving Checkout** embeds on your own site and costs your charity nothing. JustGiving says: "We'll cover processing fees from a donor's voluntary contribution, or we'll absorb the cost if they don't tip" ([JustGiving](https://justgiving-charitysupport.zendesk.com/hc/en-us/articles/14484027062289-Is-Giving-Checkout-free-for-every-donation)).

## How to keep the fee cover for your charity

When I first wrote this article, I only recommended GiveWP. A year of setting up donation forms for charities changed my mind.

### Option 1: Plentisome (disclosure: I built it)

[Plentisome](https://plentisome.org/?utm_source=wildamer.com&utm_medium=referral) is donation software for UK charities, and it exists because of the GiveWP bugs below.

- Donors can cover your card and platform fees. Nothing extra is pre-selected.
- The fee is 3% at most, with no monthly bill. It falls as more charities join, and the formula is public.
- Monthly donations run through your own Stripe account, so they stay yours if you leave.
- Gift Aid applies to the whole gift.
- Donor data is encrypted per charity, and again in the database and backups.
- No website needed: share a link to your form, or paste one snippet into your site.

It's in alpha right now with a small group of charities.

### Option 2: Your own form with GiveWP (WordPress)

GiveWP is now sold by Liquid Web in a bundle with three other plugins, from $350/year for one site to $999/year for 100 sites ([Liquid Web](https://www.liquidweb.com/software/give/)). The free version charges a "Gateway fee + 2% platform fee" on one-time Stripe donations, and the "Platform fee is removed with any paid license". It doesn't ask donors for tips either: "We won't ask them for tips to support our platform" ([Nexcess docs](https://docs.nexcess.com/software/give/understanding-donation-transaction-fees-in-givewp/)).

But when I set it up for a charity I volunteer with in 2025, I hit bug after bug:

- The currency switcher picked the wrong currency by location. A US visitor got GBP, France got USD.
- Gift Aid forces GBP as the main currency, so you can't base a campaign in EUR.
- Moving fields around in the form builder broke the form.
- "In honour of" gifts needed a code fix from me to work.
- I had to write [my own API plugin](/project/wordpress-givewp-api-enhanced) to get the data out for CRM sync.

Security is the other worry. A WordPress site runs many plugins, and each one widens the attack surface. On the WordPress sites I set up, donor data sat unencrypted in the database.

I have no affiliation with GiveWP. I do own Plentisome, so weigh my opinion accordingly.

### When does it make sense to use these platforms?

In my opinion, a tip-based platform only makes sense if your charity is tiny (makes less than £500 per month). Even then, pick one that covers your card fees and makes a £0 tip easy to find. No website? Plentisome gives you a form link you can share.

## What happens to your monthly donors if you leave

Where your monthly donations live decides whether they can come with you. I found three patterns.

**1. You can't take them with you.**

- **JustGiving:** UK Direct Debits "will continue to be paid to your charity until the donor chooses to cancel them", but they stay on JustGiving ([JustGiving](https://justgiving-charitysupport.zendesk.com/hc/en-us/articles/14514121614865-How-do-I-cancel-my-membership)).
- **Enthuse:** regular donation schedules "cannot be transferred to the Customer or its nominated payment processor". New customers can no longer connect their own Stripe, PayPal or GoCardless ([Enthuse terms](https://enthuse.com/customer-terms/)).
- **Fundraise Up:** it "does not create automatic subscriptions in Stripe for recurring donations", so it starts each payment itself ([Fundraise Up](https://fundraiseup.com/support/stripe-recurring-donations/)). Its advice when switching is "keeping plans active until they are successfully moved to your new platform" ([Fundraise Up](https://fundraiseup.com/support/uninstall/)).
- **CAF Donate:** when you leave, "the Customer shall be responsible for making alternative arrangements for the administration of donations" ([CAF terms, clause 18.2.5](https://www.cafonline.org/docs/default-source/supporting-documents/caf-donate/caf-charity-dashboard-terms-conditions_0824.pdf)).
- **Chuffed:** "you aren't able to cancel a donor's regular giving subscription, donors can manage this from their Chuffed account" ([Chuffed](https://docs.chuffed.org/en/articles/12571009)).
- **Localgiving:** its terms say the Foundation "may forward the funds to an alternative Charity or the Foundation may retain the funds" ([Localgiving terms](https://localgiving.org/legal/terms-of-service)).
- **Zeffy:** you can't connect your existing Stripe account, so payments run through Zeffy's ([Zeffy support](https://support.zeffy.com/connecting-an-existing-stripe-account)).

**2. They stop when you leave.**

- **Raisely:** its steps for closing an account include "Cancel these donations in the Raisely Supporter Management Tool" ([Raisely](https://support.raisely.com/hc/en-us/articles/44649179127693-Closing-an-Account)). It takes its fee from your Stripe account as an "application fee". Here's a real payment:
  ![Stripe payment breakdown showing a Raisely application fee](/imgs/article-uk-fundraising-platform-fees/raisely-stripe-transaction.png)
- **Donorbox:** close your account and "All active recurring donation plans will be immediately canceled" ([Donorbox](https://donorbox.zendesk.com/hc/en-us/articles/360020292452-How-do-I-close-my-account)). Disconnect Stripe and "all existing recurring donations will fail to process" ([Donorbox](https://donorbox.zendesk.com/hc/en-us/articles/43270648770324)).
- **Donorfy:** disconnect Stripe and "Recurring payments that used Stripe, will no longer be collected" ([Donorfy](https://help-donorfy.theaccessgroup.com/en/articles/14528393-disconnect-from-stripe)).
- **Crowdfunder:** regular donations run "until you cancel the regular donation or the Project closes, whichever comes first" ([Crowdfunder terms](https://www.crowdfunder.co.uk/terms-conditions)).

**3. They stay yours, in your own Stripe.**

- **Beacon:** "They will continue to process normally even if you leave Beacon" ([Beacon](https://guide.beaconcrm.org/en/articles/5720216-how-to-delete-your-account)).
- **GiveWP:** "Recurring subscriptions are managed at the payment gateway, not within WordPress" ([Nexcess docs](https://docs.nexcess.com/software/give/adding-existing-subscriptions-to-givewp/)).
- **Plentisome:** monthly donations run through your own Stripe account.

### Integrations cost extra

When your donor data lives on a platform, syncing it to your CRM costs money. MoveData charges $209/month (or $179/month billed annually) for a single integration like Raisely to Salesforce ([MoveData pricing](https://www.movedata.io/pricing/)). Zapier bills per task: 10,000 tasks a month costs $129 to $193.50/month on its Professional plan ([Zapier pricing](https://zapier.com/pricing)).

---

## The tip each platform asks for, and other fees

All figures below were checked on 7 December 2026, unless a section says otherwise.

### Donorbox: fee cover instead of a tip, integrations cost extra

Donorbox says donors see "no tips, and no hidden fees" ([Donorbox](https://donorbox.org/compare/donorbox-vs-zeffy)). It asks donors to cover the fees instead. Its free Standard plan charges 2.95% per donation, or 3.95% for events, memberships and peer-to-peer. Pro costs $150/month and drops that to 1.75%. Prices are in US dollars, even on the UK page. Zapier and API access is a $17/month add-on, and premium integrations like Salesforce need the Premium plan ([Donorbox UK pricing](https://donorbox.org/uk-pricing)).

In my November 2025 test, Donorbox kept only its own rate and passed the rest of the donor's fee cover to the charity. Here's the real payment:

![Donorbox transaction example](/imgs/article-uk-fundraising-platform-fees/donorbox-example.png)

### Givey: 5% on top, card fees included

Givey says: "We charge 5% on top of the donation amount, e.g. a £10 donation would be £10.50", and that covers the Stripe fees ([Givey, December 2020](https://support.givey.com/en/articles/764870-what-are-your-charges-or-fees)). It offers a donate button, but I couldn't find a way to embed a full form on your own site.

### Fundraise Up: pricing is now by demo only

In November 2025, Fundraise Up asked donors to add 16.7% on £3, down to 7% on £1,000, and charged 4%. Its pricing page no longer lists 4%. It now shows a "~1% average effective Fundraise Up cost", which it says is "not a contracted or guaranteed rate" ([Fundraise Up pricing](https://fundraiseup.com/pricing/)). The calculator still uses the old 4%.

New campaigns use "Adaptive" fee cover by default. Fundraise Up says its "AI learns which supporters are most likely to cover transaction costs and decides for each one whether to preselect the option" ([Fundraise Up docs](https://fundraiseup.com/docs/transaction-costs/)).

### JustGiving: under investigation for its tips

Civil Society reported on 3 December 2026 that JustGiving "applies an automatic 19% fee (previously 17%) to all donations, which donors can reduce to 12.5% through a sliding scale, after card details have been entered". The same report says the Fundraising Regulator has confirmed a formal investigation into JustGiving's zero-tip options. There's no finding yet ([Civil Society](https://www.civilsociety.co.uk/news/fundraising-regulator-investigates-justgiving-over-zero-tip-options.html)).

In January 2026, the regulator said: "We do not consider JustGiving's interface to be fully compliant with the Code of Fundraising Practice" ([Third Sector](https://www.thirdsector.co.uk/justgivings-website-not-fully-compliant-fundraising-code-regulator-warns/fundraising/article/1944880)). Since 1 November 2025, the Code says: "If the fee can be removed, you must offer a straightforward way for users to do this" ([Code 9.1.3](https://www.fundraisingregulator.org.uk/code/specific-fundraising-methods/online-fundraising-platforms)). The regulator's guidance also asks for a zero option with "equal prominence", and the updated Code makes following that guidance mandatory ([Civil Society](https://www.civilsociety.co.uk/news/regulator-in-contact-with-fundraising-platforms-over-zero-tip-rule-change.html)).

JustGiving's charity terms say a donor's voluntary contribution "will be retained by JustGiving" ([JustGiving terms, 6.4](https://www.justgiving.com/about/info/charities-terms-and-conditions)). On fundraising pages, JustGiving says: "You just pay our standard 1.9% +30p payment processing fees and 5% on Gift Aid." Its Grow plan costs £15/month (+VAT), or £39/month (+VAT) if you raise more than £15,000 a year ([JustGiving pricing](https://www.justgiving.com/about/pricing)).

JustGiving made [£59m of income](https://www.independent.co.uk/news/uk/home-news/justgiving-charity-fees-gofundme-charges-b2626683.html) in 2023. Civil Society later reported a £25.8m dividend ([Civil Society](https://www.civilsociety.co.uk/news/regulator-to-tighten-fundraising-platforms-zero-tip-rules-from-next-month.html)).

### GoFundMe: big tip, but donors can slide it to zero

Civil Society reported that GoFundMe UK "automatically adds a 17.5% tip to donations", "which can be reduced to nil through a sliding scale" ([Civil Society](https://www.civilsociety.co.uk/news/fundraising-regulator-investigates-justgiving-over-zero-tip-options.html)). GoFundMe's terms say "Donors may decline to tip GoFundMe by moving the tip slider to 0%" and "Tips go directly to GoFundMe" ([GoFundMe UK terms](https://www.gofundme.com/en-gb/c/terms)). Certified charity fundraisers pay a transaction fee of 1.9% + £0.20, VAT included ([GoFundMe UK pricing](https://www.gofundme.com/en-gb/c/pricing)).

### Crowdfunder.co.uk: tip added by default, and you pay card fees plus VAT

Crowdfunder says: "Tipping is added by default when making a pledge, although users can customise or remove it". To give nothing, donors pick "Enter custom amount" and enter £0 ([Crowdfunder](https://help.crowdfunder.co.uk/en/articles/2702671-tipping-on-pledges-and-donations)). It doesn't publish the default, so the calculator assumes 20%.

Charities pay no platform fee, but pay "1.9% + 20p (per pledge)" on UK and EU cards, plus VAT ([Crowdfunder fees](https://www.crowdfunder.co.uk/fees)).

### WhyDonate: free for one-off gifts, 3% on monthly ones

"WhyDonate charges no platform fee on one-time donations." From the second monthly payment, "no tip is collected, so a 3% platform commission applies to each subsequent payment". Your charity pays card fees of 1.9% + £0.25 on GBP donations. Donors can set the tip to zero, but "The tip option itself can no longer be removed from donation forms" ([WhyDonate fees](https://whydonate.com/fees)). In my November 2025 tests it asked for 14% on most amounts.

### Funraisin: tips up to £30, pricing not published

Funraisin doesn't publish its pricing. On a live Royal Marsden form, it asks donors for £0.95 to £30 in "transaction fees", including £1.33 on a £10 gift ([Royal Marsden](https://fundraise.royalmarsden.org/transaction-fees)). Under its "User Contribution" model, "Funraisin charges a small service fee to its customer equal to the amount the donor includes on top of their transaction", and "If the donor opts out, the fee is $0" ([Funraisin](https://support.funraisin.co/blog/rba-card-surcharge-changes-funraisin)).

For Gift Aid, you can claim from HMRC yourself, or use Swiftaid: "Funraisin charges a fee of 2.25% of the Gift Aid amount" ([Funraisin Gift Aid](https://support.funraisin.co/blog/gift-aid)).

### Raisely: tips set by Raisely, and you can't discourage them

Raisely says: "By default, we ask your donors to add a small optional tip" ([Raisely pricing](https://www.raisely.com/pricing)), and "This tip goes to Raisely and covers Raisely's platform fee only" ([Raisely help centre](https://support.raisely.com/hc/en-us/articles/44649184230157-Pricing-and-Fees)). Its terms, effective 11 January 2026, say suggested tips "are determined by Raisely at its discretion", and that charities "must not do or say anything that may discourage a person from making a Donor Tip" ([Raisely terms](https://raisely.com/terms)).

With tips off, "the flat fee is 4% (excluding applicable tax)". Pro costs "US$119/month or US$714/year" ([Raisely pricing](https://www.raisely.com/pricing)).

### Enthuse: monthly fees, plus 5% of your Gift Aid

Enthuse's terms say the tip is paid "directly to Enthuse" and is "to be retained by Enthuse". Packages without a tip pay a "Platform Fee (5%)" and a "Payment Provider Fee (1.9% + 30p per transaction)" ([Enthuse terms](https://enthuse.com/customer-terms/)). Enthuse doesn't publish its tip. In my November 2025 tests it asked for 17% on £3, down to about 7% on large gifts.

The Donations plan costs £39.99/month with "No platform fee and no payment provider fee", and Fundraising costs £24.99/month. "Prices are exclusive of VAT where applicable." Every plan takes 5% of your Gift Aid ([Enthuse pricing](https://enthuse.com/pricing/)).

### Localgiving: a tip on smaller gifts, 5% on larger ones

Donors can add "An optional tip for Localgiving on gifts of £200 or less". Gifts over £200 carry a 5% Localgiving fee "unless the donor covers it". Card processing is 1.9% + 20p for UK cards, Localgiving takes 5% of the Gift Aid amount, and paid plans start "from £12.50 a month + VAT" ([Localgiving fees](https://localgiving.org/fees)).

### Chuffed: an optional tip, no platform fee

Chuffed says it "doesn't charge campaigners to start or run a campaign", and "Tips to Chuffed are entirely optional. You can change your tip to any amount, or remove it" ([Chuffed](https://docs.chuffed.org/en/articles/6065409)).

### CAF Donate: no tip, a fee on every gift instead

CAF says: "We just charge a small fee per donation." One-off gifts cost "4% of the total donation (including Gift Aid)", or 3.5% with a CAF Cash Account. Monthly gifts cost "2% of the gross donation (minimum fee of 20p per donation)", plus a £1 Direct Debit set-up fee (£1.50 on paper) ([CAF](https://www.cafonline.org/services-for-charities/funding-for-charities/fundraise-online)).

---

## Wrapping up

Most platforms here ask donors for a tip of 5% to 20% on top of every gift, and some also take a cut of your donations or your Gift Aid.

My bottom line:

- **Let donors cover your real fees**, not tip a platform.
- **Keep monthly donations in your own Stripe account**, so they keep running if you leave.
- **Check the tip before you sign up:** is it pre-selected, and how easy is £0 to find?
