<script setup>
const route = useRoute()
const siteUrl = 'https://my-portofolio-iota-swart.vercel.app'
useHead(() => ({
  link: [{ rel: 'canonical', href: siteUrl + route.path }]
}))
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
