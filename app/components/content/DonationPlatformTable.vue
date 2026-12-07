<script setup lang="ts">
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '~/components/ui/table'
import { DONATION_PLATFORMS, type DonationPlatform } from '~/data/donation-platforms'

function keptBy(platform: DonationPlatform) {
  const asksNothing = platform.extraRate(10) === 0
  if (asksNothing) return 'n/a'
  if (platform.platformCut === 'tip') return 'Platform'
  if (platform.platformCut === 0) return 'Charity'
  return `Charity, after a ${+(platform.platformCut * 100).toFixed(2)}% fee`
}

// Sources without a link are my own test checkouts, shown once as a footnote instead of on every row
const isTested = (p: DonationPlatform) => p.sources.some((source) => !source.url)

const COLUMNS = [
  {
    label: 'Donors are asked for',
    value: (p: DonationPlatform) => p.asksDonors + (isTested(p) ? ' *' : '')
  },
  { label: 'Pre-selected?', value: (p: DonationPlatform) => p.preselected },
  { label: 'Can donors pick £0?', value: (p: DonationPlatform) => p.zeroOption },
  { label: 'Who keeps it', value: keptBy }
]

// On phones each row stacks into a card, with the column name shown above each value
const STACK_ON_PHONE = 'max-sm:block max-sm:[&_tbody]:block max-sm:[&_tr]:block max-sm:[&_td]:block'
const LABEL_ON_PHONE =
  'max-sm:py-1 max-sm:before:block max-sm:before:text-sm max-sm:before:text-muted-foreground max-sm:before:content-[attr(data-label)]'
</script>

<template>
  <div class="not-prose bg-card rounded-lg border text-sm">
    <Table :class="STACK_ON_PHONE">
      <TableHeader class="max-sm:hidden">
        <TableRow class="hover:bg-transparent">
          <TableHead class="whitespace-normal">Platform</TableHead>
          <TableHead v-for="column in COLUMNS" :key="column.label" class="whitespace-normal">
            {{ column.label }}
          </TableHead>
          <TableHead>Sources</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="platform in DONATION_PLATFORMS" :key="platform.name" class="max-sm:py-2">
          <TableCell class="whitespace-normal font-medium">{{ platform.name }}</TableCell>
          <TableCell
            v-for="column in COLUMNS"
            :key="column.label"
            :data-label="column.label"
            class="whitespace-normal"
            :class="LABEL_ON_PHONE"
          >
            {{ column.value(platform) }}
          </TableCell>
          <TableCell data-label="Sources" class="whitespace-normal" :class="LABEL_ON_PHONE">
            <div v-for="source in platform.sources.filter((s) => s.url)" :key="source.label">
              <a :href="source.url" target="_blank" class="underline">{{ source.label }}</a>
              ({{ source.date }})
            </div>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
    <p class="px-3 py-2 border-t text-muted-foreground">
      * From my own test checkouts in November 2025.
    </p>
  </div>
</template>
