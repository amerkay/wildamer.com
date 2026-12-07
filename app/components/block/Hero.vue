<script lang="ts" setup>
import { plentisomeUrl } from '~/lib/utils'
</script>

<template>
  <div class="relative w-full">
    <Container class="flex flex-col gap-y-5 lg:flex-row lg:gap-10">
      <div class="flex h-full items-center justify-center lg:w-2/3 xl:w-1/2">
        <div class="text-center lg:text-left">
          <Badge
            variant="secondary"
            class="px-3 py-1.5 text-xs font-normal lg:text-sm lg:py-2 flex-wrap tracking-tight"
            >Plentisome is in alpha &ndash;
            <NuxtLink
              :to="plentisomeUrl('/contact?topic=feedback')"
              target="_blank"
              class="font-bold text-foreground dark:text-background"
              >UK charities, tell me what you think</NuxtLink
            >
            <Icon name="lucide:arrow-right" class="ml-0.5 h-4 w-4" />
          </Badge>
          <h1 class="mb-4 mt-7 text-4xl md:text-4xl lg:mb-6 lg:mt-5 xl:text-5xl font-heading">
            I built Plentisome: donors pay your fees, not tip a platform
            <span>👋</span>
          </h1>
          <p class="text-lg text-muted-foreground lg:text-xl">
            Donation software for UK charities. 3% at most, no monthly bill, and monthly donations
            stay in your own Stripe account. Built after a year volunteering as a tech consultant
            for wildlife charities.
          </p>

          <div class="mt-8 grid grid-cols-1 gap-3 lg:flex lg:mt-12">
            <NuxtLink :to="plentisomeUrl()" target="_blank">
              <Button size="lg" class="min-w-72 w-full sm:w-auto">Visit Plentisome</Button>
            </NuxtLink>
            <NuxtLink to="/contact">
              <Button size="lg" variant="outline" class="w-full sm:w-auto">Contact me</Button>
            </NuxtLink>
          </div>
          <p class="mt-5 text-sm text-muted-foreground">
            I still volunteer for BOSF, Pangea Trust and Cuan Wildlife Rescue, but I'm not taking on
            new consulting projects.
          </p>
        </div>
      </div>

      <div
        class="mt-12 lg:mt-0 flex h-full items-center justify-center lg:justify-end lg:w-1/3 xl:w-1/2"
      >
        <WildChat class="max-w-xs h-[600px] xl:max-w-sm xl:h-[550px]" />
      </div>
    </Container>
  </div>
</template>
