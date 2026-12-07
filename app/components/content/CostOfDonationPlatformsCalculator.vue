<script setup lang="ts">
import { computed, ref } from 'vue'
import HelpTooltip from '~/components/base/HelpTooltip.vue'
import { DONATION_PLATFORMS, testedDate, type DonationPlatform } from '~/data/donation-platforms'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '~/components/ui/accordion'
import { Slider } from '~/components/ui/slider'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '~/components/ui/table'

// Donation amounts and their percentage distribution (from real data)
const DONATION_DISTRIBUTION = [
  { amount: 3, percentage: 0.158 }, // £3: 15.80%
  { amount: 5, percentage: 0.427 }, // £5: 42.70%
  { amount: 10, percentage: 0.364 }, // £10: 36.40%
  { amount: 20, percentage: 0.0318 }, // £20: 3.18%
  { amount: 50, percentage: 0.0063 }, // £50: 0.63%
  { amount: 100, percentage: 0.0026 }, // £100: 0.26%
  { amount: 200, percentage: 0.0016 }, // £200: 0.16%
  { amount: 500, percentage: 0.0002 }, // £500: 0.02%
  { amount: 1000, percentage: 0.0002 } // £1000: 0.02%
]

const SLIDER_VALUES = [1000, 5000, 10000, 25000, 50000, 100000]
const sliderIndex = ref([2]) // Default £10k
const fundraisingGoal = computed(() => SLIDER_VALUES[sliderIndex.value[0] ?? 2] ?? 10000)

// Calculate donation distribution to match goal
function calculateDonationCounts(targetAmount: number): Array<{ amount: number; count: number }> {
  const distribution = DONATION_DISTRIBUTION.map((d) => ({
    amount: d.amount,
    count: Math.round((targetAmount * d.percentage) / d.amount)
  })).filter((d) => d.count > 0)

  // Adjust to hit target more precisely
  const currentTotal = distribution.reduce((sum, d) => sum + d.amount * d.count, 0)
  const diff = targetAmount - currentTotal

  if (Math.abs(diff) > 0.01) {
    // Find best bucket to adjust
    const sortedByAmount = [...distribution].sort((a, b) => a.amount - b.amount)

    if (diff > 0) {
      // Need to add - use smallest amounts
      for (const item of sortedByAmount) {
        const neededCount = Math.floor(diff / item.amount)
        if (neededCount > 0) {
          item.count += neededCount
          break
        }
      }
    } else {
      // Need to remove - use largest amounts
      for (const item of sortedByAmount.reverse()) {
        const excessCount = Math.min(item.count, Math.floor(Math.abs(diff) / item.amount))
        if (excessCount > 0) {
          item.count -= excessCount
          break
        }
      }
    }
  }

  return distribution.filter((d) => d.count > 0)
}

function calculatePlatformCost(platform: DonationPlatform, goal: number) {
  const breakdown = calculateDonationCounts(goal).map(({ amount, count }) => {
    const extra = Math.min(amount * platform.extraRate(amount), platform.extraCap ?? Infinity)
    const charge = amount + extra
    const platformKeeps = platform.platformCut === 'tip' ? extra : charge * platform.platformCut
    const cardFee = platform.cardFee
      ? charge * platform.cardFee.percent + platform.cardFee.fixed
      : 0
    return {
      amount,
      count,
      extraPercent: (extra / amount) * 100,
      extra: extra * count,
      donorsPay: charge * count,
      platformKeeps: platformKeeps * count,
      cardFees: cardFee * count
    }
  })
  type Row = (typeof breakdown)[number]
  const total = (key: keyof Row) => breakdown.reduce((sum, row) => sum + row[key], 0)
  const donorsPay = total('donorsPay')
  const platformKeeps = total('platformKeeps')
  const cardFees = total('cardFees')

  return {
    ...platform,
    breakdown,
    donorsPay,
    platformKeeps,
    cardFees,
    charityGets: donorsPay - platformKeeps - cardFees,
    totalDonations: total('count')
  }
}

// Most to the charity first; on a tie, cheapest for donors first
const results = computed(() =>
  DONATION_PLATFORMS.map((p) => calculatePlatformCost(p, fundraisingGoal.value)).sort(
    (a, b) => Math.round(b.charityGets) - Math.round(a.charityGets) || a.donorsPay - b.donorsPay
  )
)
const ownForm = computed(() => results.value.find((r) => r.isOwnForm)!)
const worst = computed(() => results.value[results.value.length - 1]!)

// Formatting helpers
const fmt = (n: number | undefined) => {
  if (n === undefined) return '£0.00'
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(n)
}

// Costs show with a minus sign, except nothing at all
const minus = (n: number) => (Math.round(n) === 0 ? fmt(0) : `−${fmt(n)}`)

const HIDE_ON_PHONE = 'hidden sm:table-cell'

const fmtShort = (n: number) => (n >= 1000 ? `£${n / 1000}k` : fmt(n))

const formatNumber = (n: number) => {
  return new Intl.NumberFormat('en-GB').format(n)
}

const COLUMNS = [
  {
    label: 'Donors pay',
    help: 'Donations plus any tip or fee cover donors are asked to add.',
    hideOnPhone: true
  },
  {
    label: 'Platform keeps',
    help: "The tip, or the platform's share of the fee cover. For CAF, its fee on each gift."
  },
  {
    label: 'Card fees',
    help: "Card processing your charity pays. 'Included' means the platform absorbs it.",
    hideOnPhone: true
  },
  { label: 'Charity gets', help: 'Donors pay, minus what the platform keeps, minus card fees.' }
]

const getTooltipText = (totalDonations: number) => {
  return `This simulates ${formatNumber(totalDonations)} donations, spread like 14k real payments received by charities I worked with. It shows the tip or fee cover donors are asked to add at each amount.`
}
</script>

<template>
  <div class="not-prose w-full space-y-6 max-w-4xl mx-auto">
    <!-- Header -->
    <div class="space-y-2">
      <h2 class="text-3xl font-bold text-foreground!">UK donation platform fee calculator</h2>
      <p class="text-muted-foreground max-w-prose">
        Pick a fundraising goal to see what reaches your charity on each platform.
      </p>
    </div>

    <!-- Slider -->
    <div class="bg-card rounded-lg p-6 shadow-sm border">
      <div class="space-y-4">
        <div class="flex justify-between items-baseline">
          <span class="font-medium text-muted-foreground">Fundraising goal</span>
          <span class="text-2xl font-bold">{{ fmt(fundraisingGoal) }}</span>
        </div>

        <Slider
          v-model="sliderIndex"
          :min="0"
          :max="SLIDER_VALUES.length - 1"
          :step="1"
          class="pt-2 mb-3"
        />

        <div
          class="flex justify-between text-center text-sm font-bold text-muted-foreground w-full"
        >
          <span>{{ fmtShort(SLIDER_VALUES[0] ?? 1000) }}</span>
          <span>{{ fmtShort(SLIDER_VALUES[SLIDER_VALUES.length - 1] ?? 100000) }}</span>
        </div>
      </div>
    </div>

    <!-- Key Insights -->
    <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
      <div class="bg-card rounded-lg p-4 border text-center">
        <HelpTooltip
          content="The tips and fees kept by the platform that leaves your charity with the least."
        >
          <div class="text-2xl font-bold text-destructive">{{ fmt(worst.platformKeeps) }}</div>
          <Icon name="lucide:circle-question-mark" size="15" />
        </HelpTooltip>
        <div class="text-sm text-muted-foreground mt-1">Kept by {{ worst.name }}</div>
      </div>

      <div class="bg-card rounded-lg p-4 border text-center">
        <HelpTooltip
          content="Donors cover only the card fee, so your charity gets every pound they meant to give."
        >
          <div class="text-2xl font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
            {{ fmt(ownForm.charityGets) }}
          </div>
          <Icon name="lucide:circle-question-mark" size="15" />
        </HelpTooltip>
        <div class="text-sm text-muted-foreground mt-1">You get with your own form</div>
      </div>

      <div class="bg-card rounded-lg p-4 border text-center col-span-2 md:col-span-1">
        <HelpTooltip
          content="How much more your charity gets with your own form than with the platform that leaves you the least."
        >
          <div class="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            +{{ fmt(ownForm.charityGets - worst.charityGets) }}
          </div>
          <Icon name="lucide:circle-question-mark" size="15" />
        </HelpTooltip>
        <div class="text-sm text-muted-foreground mt-1">More than {{ worst.name }}</div>
      </div>
    </div>

    <!-- Comparison Table -->
    <div class="bg-card rounded-lg border shadow-sm">
      <!-- Fixed columns on phones so long names wrap instead of pushing the table wider -->
      <Table class="max-sm:table-fixed">
        <TableHeader>
          <TableRow class="hover:bg-transparent">
            <TableHead class="max-sm:w-[44%] sm:min-w-[200px]">Platform</TableHead>
            <TableHead
              v-for="column in COLUMNS"
              :key="column.label"
              class="text-right whitespace-normal"
              :class="{ [HIDE_ON_PHONE]: column.hideOnPhone }"
            >
              <HelpTooltip :content="column.help">
                <span :class="{ 'font-semibold': column.label === 'Charity gets' }">{{
                  column.label
                }}</span>
                <Icon name="lucide:circle-question-mark" size="14" />
              </HelpTooltip>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow
            v-for="result in results"
            :key="result.name"
            :class="
              result.isOwnForm
                ? 'bg-emerald-50/50 dark:bg-emerald-950/20 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30'
                : 'hover:bg-muted/50'
            "
          >
            <TableCell class="font-medium whitespace-normal break-words">
              <Accordion type="single" collapsible class="w-full">
                <AccordionItem value="breakdown" class="border-none">
                  <AccordionTrigger header-as="div" class="hover:no-underline p-0 font-sans">
                    <div class="text-left">
                      <div class="text-foreground" :class="{ 'font-bold': result.isOwnForm }">
                        {{ result.name }}
                      </div>
                      <div class="text-sm text-muted-foreground">
                        {{ result.summary }}
                        <template v-if="testedDate(result)"
                          >(tested {{ testedDate(result) }})</template
                        >
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div class="mt-3 space-y-2 text-sm">
                      <div class="mb-3">
                        <HelpTooltip :content="getTooltipText(result.totalDonations)">
                          <span class="font-semibold text-muted-foreground"
                            >Donors asked to add, by amount:</span
                          >
                          <Icon name="lucide:circle-question-mark" size="15" />
                        </HelpTooltip>
                      </div>
                      <div
                        v-for="item in result.breakdown"
                        :key="item.amount"
                        class="flex justify-between items-center py-1 border-t border-border/50 first:border-t-0"
                      >
                        <span class="text-muted-foreground">
                          {{ item.count }} × £{{ item.amount }}
                        </span>
                        <span class="font-mono text-right">
                          {{ item.extraPercent.toFixed(1) }}% = {{ fmt(item.extra) }}
                        </span>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </TableCell>
            <TableCell class="text-right font-mono" :class="HIDE_ON_PHONE">{{
              fmt(result.donorsPay)
            }}</TableCell>
            <TableCell
              class="text-right font-mono"
              :class="{ 'text-red-700 dark:text-red-400': Math.round(result.platformKeeps) > 0 }"
            >
              {{ minus(result.platformKeeps) }}
            </TableCell>
            <TableCell class="text-right text-muted-foreground font-mono" :class="HIDE_ON_PHONE">
              <span v-if="result.cardFee">{{ minus(result.cardFees) }}</span>
              <span v-else class="text-sm">included</span>
            </TableCell>
            <TableCell
              class="text-right font-semibold font-mono"
              :class="{ 'text-emerald-600 dark:text-emerald-400': result.isOwnForm }"
            >
              {{ fmt(result.charityGets) }}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <!-- Methodology -->
    <div class="text-sm text-muted-foreground max-w-prose">
      <p>
        Simulates donations spread like 14k real gifts, and assumes every donor accepts the
        suggested tip or fee cover. Monthly plans and Gift Aid fees are not included. Sources and
        check dates are in the "Tips at a glance" table below.
      </p>
    </div>
  </div>
</template>

<style scoped>
* {
  transition-property: width, height, transform, opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
