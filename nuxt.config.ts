// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  runtimeConfig: {
    mailHost: process.env.NUXT_MAIL_HOST,
    mailPort: process.env.NUXT_MAIL_PORT,
    mailUser: process.env.NUXT_MAIL_USER,
    mailPassword: process.env.NUXT_MAIL_PASSWORD,
    contactEmail: process.env.NUXT_CONTACT_EMAIL
  },

  modules: [
    '@nuxtjs/tailwindcss'
  ],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'id', class: 'dark' },
      title: 'Nur Sawaluddin - IT Technical Support & WordPress Developer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Portofolio Nur Sawaluddin — IT Technical Support & WordPress Developer. Staff IT STAH Dharma Nusantara Jakarta: jaringan, server Linux, hosting, website kampus & organisasi, WordPress, Laravel, dan MySQL.'
        },
        { name: 'author', content: 'Nur Sawaluddin' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'id_ID' },
        { property: 'og:site_name', content: 'Nur Sawaluddin' },
        { property: 'og:title', content: 'Nur Sawaluddin - IT Technical Support & WordPress Developer' },
        { property: 'og:description', content: 'IT Technical Support & WordPress Developer. Terbuka untuk peluang kerja dan project freelance.' },
        { property: 'og:url', content: 'https://my-portofolio-iota-swart.vercel.app/' },
        { property: 'og:image', content: 'https://my-portofolio-iota-swart.vercel.app/images/profile-photo.png' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Nur Sawaluddin - IT Technical Support & WordPress Developer' },
        { name: 'twitter:description', content: 'IT Technical Support & WordPress Developer. Terbuka untuk peluang kerja dan project freelance.' },
        { name: 'twitter:image', content: 'https://my-portofolio-iota-swart.vercel.app/images/profile-photo.png' },
      ],
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com'
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: 'anonymous'
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap'
        }
      ]
    }
  }
})
