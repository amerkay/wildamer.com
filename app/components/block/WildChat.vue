<script setup lang="ts">
import ChatWindow from '~/components/chat/ChatWindow.vue'

// participants
const participants = [
  {
    id: 'amer',
    label: 'Amer Kawar',
    emoji: '👋',
    avatarImg: '/imgs/avatar-me.png'
    // avatarClass: "bg-primary text-primary-foreground shadow-sm",
  },
  {
    id: 'owl',
    label: 'Wildlife Aid UK',
    emoji: '🦉',
    avatarImg: '/imgs/avatar-barnowl.jpg'
    // avatarClass: "bg-secondary text-secondary-foreground",
  },
  {
    id: 'orangutan',
    label: 'Borneo Orangutan Survival Foundation',
    emoji: '🦧',
    avatarImg: '/imgs/avatar-orangutan.png'
    // avatarClass: "bg-secondary text-secondary-foreground",
  },
  {
    id: 'seal',
    label: 'Seal Rescue Ireland',
    emoji: '🦭',
    avatarImg: '/imgs/avatar-seal.jpg'
    // avatarClass: "bg-accent text-accent-foreground",
  },
  {
    id: 'flying-fox',
    label: 'Bat Society of Cairns',
    emoji: '🦇',
    avatarImg: '/imgs/avatar-flyingfox2.jpg'
    // avatarClass: "bg-accent text-accent-foreground",
  },
  {
    id: 'elephant',
    label: 'Pangea Trust - Elephant Sanctuary',
    emoji: '🐘',
    avatarImg: '/imgs/avatar-elephant.png'
    // avatarClass: "bg-accent text-accent-foreground",
  }
]

// chat script
const chatScript = [
  {
    from: 'owl',
    text: 'Hoot! A platform asked my donor for a £2 tip on an £8 gift. Is that normal?',
    typingMs: 1700,
    afterDelay: 450,
    showName: true
  },
  {
    from: 'orangutan',
    text: 'If we leave our platform, do our monthly adopters leave with it? That would drive me bananas.',
    typingMs: 800,
    afterDelay: 300,
    showName: true
  },
  {
    from: 'flying-fox',
    text: 'I hang upside down all night thinking: why does Gift Aid cost us 5% too?',
    typingMs: 1000,
    afterDelay: 300,
    showName: true
  },
  {
    from: 'elephant',
    text: 'Elephants never forget a buggy donation form. Can we get one that just works?',
    typingMs: 800,
    afterDelay: 300,
    showName: true
  },
  {
    from: 'amer',
    text: "That's why I built Plentisome. Donors cover your fees, and monthly gifts stay in your own Stripe.",
    typingMs: 500,
    afterDelay: 0,
    showName: true
  }
]
</script>

<template>
  <div class="flex flex-col items-end w-full">
    <!-- for card: border bg-card text-card-foreground shadow-md -->
    <aside
      class="max-w-sm w-full md:max-w-sm lg:max-w-lg rounded-xl flex flex-col h-full"
      role="complementary"
      aria-label="Story chat preview"
    >
      <ChatWindow :participants="participants" :script="chatScript" :start-threshold="0.3" />
    </aside>
  </div>
</template>
