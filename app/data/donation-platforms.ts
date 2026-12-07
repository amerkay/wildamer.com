// Single source for the fees article: the calculator and the "tips at a glance" table both read this.
// Re-check every figure yearly; update `checked` dates in `sources` when you do.

export interface CardFee {
  percent: number
  fixed: number
}

export interface Source {
  label: string
  url?: string
  date: string
}

export interface DonationPlatform {
  name: string
  // Short line under the name in the calculator
  summary: string
  // Extra the donor is asked to add, as a share of the donation (tip or fee cover)
  extraRate: (amount: number) => number
  extraCap?: number
  // 'tip': platform keeps the whole extra. A number: platform keeps that share of the charge, the rest goes to the charity.
  platformCut: 'tip' | number
  // Card processing paid by the charity on the whole charge; null when the platform absorbs it
  cardFee: CardFee | null
  asksDonors: string
  preselected: string
  zeroOption: string
  sources: Source[]
  isOwnForm?: boolean
}

const STRIPE_UK: CardFee = { percent: 0.015, fixed: 0.2 }
const TESTED_NOV_2025: Source = { label: 'My test checkouts', date: 'Nov 2025' }

// Sources without a link are my own test checkouts
export const testedDate = (platform: DonationPlatform) =>
  platform.sources.find((source) => !source.url)?.date

// Extra that exactly covers the platform's share plus the card fee, so the charity gets the full gift
const exactCover = (platformShare: number, card: CardFee) => (amount: number) =>
  (amount + card.fixed) / (1 - platformShare - card.percent) / amount - 1

// Tiered rates from test checkouts: [upTo, rate] pairs, last rate applies above
const tiers = (pairs: [number, number][], above: number) => (amount: number) =>
  pairs.find(([upTo]) => amount <= upTo)?.[1] ?? above

export const DONATION_PLATFORMS: DonationPlatform[] = [
  {
    name: 'Your own form',
    summary: 'Donors: card fee only',
    extraRate: exactCover(0, STRIPE_UK),
    platformCut: 0,
    cardFee: STRIPE_UK,
    asksDonors: 'Card fee only (your choice)',
    preselected: 'Your choice',
    zeroOption: 'Yes',
    sources: [
      { label: 'Stripe UK pricing', url: 'https://stripe.com/gb/pricing', date: 'Dec 2026' }
    ],
    isOwnForm: true
  },
  {
    name: 'Plentisome.org (I built it)',
    summary: 'Donors: 3% + card fee',
    extraRate: exactCover(0.03, STRIPE_UK),
    platformCut: 0.03,
    cardFee: STRIPE_UK,
    asksDonors: '3% fee + card fee',
    preselected: 'No',
    zeroOption: 'Yes, the default',
    sources: [{ label: 'Plentisome fee page', url: 'https://plentisome.org/fee', date: 'Dec 2026' }]
  },
  {
    name: 'Zeffy',
    summary: 'Donors: tip 5% to 20% (5% assumed) · Charity: 0%',
    extraRate: () => 0.05,
    platformCut: 'tip',
    cardFee: null,
    asksDonors: 'Tip, "about 5% to 20%"',
    preselected: "Yes, can't default to 0%",
    zeroOption: 'Yes, via "Other"',
    sources: [
      {
        label: 'Zeffy: really free?',
        url: 'https://support.zeffy.com/zeffy-really-is-free-no-fees-no-catch-4zjir',
        date: 'Dec 2026'
      }
    ]
  },
  {
    name: 'PayPal Giving Fund',
    summary: 'Donors: nothing · Charity: 0%',
    extraRate: () => 0,
    platformCut: 'tip',
    cardFee: null,
    asksDonors: 'Nothing',
    preselected: 'n/a',
    zeroOption: 'n/a',
    sources: [
      {
        label: 'PayPal Giving Fund',
        url: 'https://www.paypal.com/uk/paypal-giving-fund/paypal-partner',
        date: 'Dec 2026'
      }
    ]
  },
  {
    name: 'JustGiving Giving Checkout',
    summary: 'Donors: tip (19% assumed) · Charity: 0%',
    extraRate: () => 0.19,
    platformCut: 'tip',
    cardFee: null,
    asksDonors: 'Tip, % not published',
    preselected: 'Not published',
    zeroOption: 'Not published',
    sources: [
      {
        label: 'JustGiving Giving Checkout',
        url: 'https://www.justgiving.com/for-charities/giving-checkout',
        date: 'Dec 2026'
      }
    ]
  },
  {
    name: 'CAF Donate',
    summary: 'Donors: nothing · Charity: 4%',
    extraRate: () => 0,
    platformCut: 0.04,
    cardFee: null,
    asksDonors: 'Nothing',
    preselected: 'n/a',
    zeroOption: 'n/a',
    sources: [
      {
        label: 'CAF: fundraise online',
        url: 'https://www.cafonline.org/services-for-charities/funding-for-charities/fundraise-online',
        date: 'Dec 2026'
      }
    ]
  },
  {
    name: 'givey.com',
    summary: 'Donors: 5%, card fees included',
    extraRate: () => 0.05,
    platformCut: 'tip',
    cardFee: null,
    asksDonors: '5% on top',
    preselected: 'Always added',
    zeroOption: 'No',
    sources: [
      {
        label: 'Givey: charges and fees',
        url: 'https://support.givey.com/en/articles/764870-what-are-your-charges-or-fees',
        date: 'Dec 2020'
      }
    ]
  },
  {
    name: 'Donorbox',
    summary: 'Donors: fee cover 11.3% to 4.4% · Charity: 2.95%',
    extraRate: tiers(
      [
        [3, 0.113],
        [5, 0.092],
        [10, 0.068],
        [20, 0.056],
        [50, 0.049],
        [100, 0.046],
        [200, 0.045]
      ],
      0.044
    ),
    platformCut: 0.0295,
    cardFee: STRIPE_UK,
    asksDonors: 'Fee cover, 11.3% to 4.4%',
    preselected: 'Not published',
    zeroOption: 'Yes',
    sources: [
      TESTED_NOV_2025,
      { label: 'Donorbox UK pricing', url: 'https://donorbox.org/uk-pricing', date: 'Dec 2026' },
      {
        label: 'Donorbox vs Zeffy',
        url: 'https://donorbox.org/compare/donorbox-vs-zeffy',
        date: 'Dec 2026'
      }
    ]
  },
  {
    name: 'Fundraise Up',
    summary: 'Donors: fee cover 16.7% to 7% · Charity: 4%',
    extraRate: tiers(
      [
        [3, 0.167],
        [5, 0.12],
        [10, 0.1],
        [20, 0.085],
        [200, 0.075]
      ],
      0.07
    ),
    platformCut: 0.04,
    cardFee: STRIPE_UK,
    asksDonors: 'Fee cover, 16.7% to 7%',
    preselected: 'Sometimes: AI decides per donor',
    zeroOption: 'Yes',
    sources: [
      TESTED_NOV_2025,
      { label: 'Fundraise Up pricing', url: 'https://fundraiseup.com/pricing/', date: 'Dec 2026' },
      {
        label: 'Fundraise Up fee cover',
        url: 'https://fundraiseup.com/docs/transaction-costs/',
        date: 'Dec 2026'
      }
    ]
  },
  {
    name: 'Enthuse',
    summary: 'Donors: tip 17% to 6.9% · Charity: £40/month',
    extraRate: tiers(
      [
        [3, 0.17],
        [5, 0.13],
        [10, 0.099],
        [20, 0.084],
        [50, 0.075],
        [100, 0.072],
        [200, 0.0705]
      ],
      0.0693
    ),
    platformCut: 'tip',
    cardFee: null,
    asksDonors: 'Tip, 17% to 6.9%',
    preselected: 'Not published',
    zeroOption: 'Not published',
    sources: [
      TESTED_NOV_2025,
      { label: 'Enthuse pricing', url: 'https://enthuse.com/pricing/', date: 'Dec 2026' }
    ]
  },
  {
    name: 'WhyDonate',
    summary: 'Donors: tip 14% to 9% · Charity: 1.9% + 25p',
    extraRate: tiers(
      [
        [250, 0.14],
        [500, 0.11]
      ],
      0.09
    ),
    platformCut: 'tip',
    cardFee: { percent: 0.019, fixed: 0.25 },
    asksDonors: 'Tip, 14% to 9%',
    preselected: 'Not published',
    zeroOption: "Yes, but charities can't remove the tip option",
    sources: [
      TESTED_NOV_2025,
      { label: 'WhyDonate fees', url: 'https://whydonate.com/fees', date: 'Nov 2026' }
    ]
  },
  {
    name: 'GoFundMe',
    summary: 'Donors: tip 17.5% · Charity: 1.9% + 20p',
    extraRate: () => 0.175,
    platformCut: 'tip',
    cardFee: { percent: 0.019, fixed: 0.2 },
    asksDonors: 'Tip, 17.5%',
    preselected: 'Yes',
    zeroOption: 'Yes, slider goes to 0%',
    sources: [
      {
        label: 'GoFundMe UK pricing',
        url: 'https://www.gofundme.com/en-gb/c/pricing',
        date: 'Dec 2026'
      },
      {
        label: 'GoFundMe UK terms',
        url: 'https://www.gofundme.com/en-gb/c/terms',
        date: 'Dec 2026'
      },
      {
        label: 'Civil Society',
        url: 'https://www.civilsociety.co.uk/news/fundraising-regulator-investigates-justgiving-over-zero-tip-options.html',
        date: '3 Dec 2026'
      }
    ]
  },
  {
    name: 'Crowdfunder',
    summary: 'Donors: tip (20% assumed) · Charity: 1.9% + 20p + VAT',
    extraRate: () => 0.2,
    platformCut: 'tip',
    cardFee: { percent: 0.0228, fixed: 0.24 },
    asksDonors: 'Tip, % not published',
    preselected: 'Yes',
    zeroOption: 'Yes, via "Enter custom amount"',
    sources: [
      {
        label: 'Crowdfunder: tipping',
        url: 'https://help.crowdfunder.co.uk/en/articles/2702671-tipping-on-pledges-and-donations',
        date: 'Apr 2026'
      },
      { label: 'Crowdfunder fees', url: 'https://www.crowdfunder.co.uk/fees', date: 'Dec 2026' }
    ]
  },
  {
    name: 'Funraisin',
    summary: 'Donors: tip 34% to 2%, max £30',
    extraRate: tiers(
      [
        [3, 0.343],
        [5, 0.222],
        [10, 0.133],
        [20, 0.092],
        [50, 0.066],
        [200, 0.06],
        [500, 0.04]
      ],
      0.02
    ),
    extraCap: 30,
    platformCut: 'tip',
    cardFee: STRIPE_UK,
    asksDonors: 'Tip, 34% to 2%, max £30',
    preselected: 'Not published',
    zeroOption: 'Yes',
    sources: [
      TESTED_NOV_2025,
      {
        label: 'Royal Marsden transaction fees',
        url: 'https://fundraise.royalmarsden.org/transaction-fees',
        date: 'Dec 2026'
      }
    ]
  },
  {
    name: 'Raisely',
    summary: 'Donors: tip 34.7% to 4.5%',
    extraRate: tiers(
      [
        [3, 0.347],
        [5, 0.226],
        [10, 0.135],
        [20, 0.09],
        [50, 0.063],
        [100, 0.05],
        [200, 0.0475],
        [500, 0.046]
      ],
      0.0455
    ),
    platformCut: 'tip',
    cardFee: STRIPE_UK,
    asksDonors: 'Tip, "dynamic", 34.7% to 4.5%',
    preselected: 'Yes, "by default"',
    zeroOption: 'Yes',
    sources: [
      TESTED_NOV_2025,
      {
        label: 'Raisely pricing and fees',
        url: 'https://support.raisely.com/hc/en-us/articles/44649184230157-Pricing-and-Fees',
        date: 'Dec 2026'
      },
      { label: 'Raisely pricing', url: 'https://www.raisely.com/pricing', date: 'Dec 2026' }
    ]
  },
  {
    name: 'JustGiving',
    summary: 'Donors: tip 19% · Charity: 1.9% + 30p',
    extraRate: () => 0.19,
    platformCut: 'tip',
    cardFee: { percent: 0.019, fixed: 0.3 },
    asksDonors: 'Tip, 19%',
    preselected: 'Yes',
    zeroOption: 'Only after card details; slider stops at 12.5%',
    sources: [
      {
        label: 'Civil Society',
        url: 'https://www.civilsociety.co.uk/news/fundraising-regulator-investigates-justgiving-over-zero-tip-options.html',
        date: '3 Dec 2026'
      },
      {
        label: 'JustGiving pricing',
        url: 'https://www.justgiving.com/about/pricing',
        date: 'Dec 2026'
      }
    ]
  }
]
