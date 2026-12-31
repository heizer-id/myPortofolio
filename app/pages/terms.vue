<script setup>
definePageMeta({
  layout: 'default'
})

useHead({
  title: 'Syarat Layanan - Nur Sawaluddin',
  meta: [
    { name: 'description', content: 'Syarat layanan situs portofolio Nur Sawaluddin.' }
  ]
})
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300 pt-32 pb-20">
    <div class="container mx-auto px-6 max-w-3xl">
      <h1 class="text-4xl font-bold text-slate-900 dark:text-white mb-4">Syarat Layanan</h1>
      <p class="text-sm text-slate-400 mb-10">Terakhir diperbarui: Desember 2026</p>

      <div class="space-y-8 text-slate-600 dark:text-slate-400 leading-relaxed">
        <section>
          <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Tentang situs ini</h2>
          <p>
            Situs ini adalah portofolio pribadi Nur Sawaluddin untuk menampilkan
            pengalaman, project, dan layanan pengembangan web. Informasi di situs ini
            bersifat umum dan bisa berubah tanpa pemberitahuan.
          </p>
        </section>

        <section>
          <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Layanan freelance</h2>
          <p>
            Permintaan project lewat form kontak bukan perjanjian kerja. Ruang lingkup,
            jadwal, dan biaya project dibahas dan disepakati terpisah secara tertulis
            sebelum pekerjaan dimulai.
          </p>
        </section>

        <section>
          <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Link ke situs lain</h2>
          <p>
            Situs ini menautkan situs project, blog, dan marketplace. Isi dan kebijakan
            situs-situs tersebut berada di luar kendali saya. Harga produk di halaman
            Store bisa berubah mengikuti marketplace.
          </p>
        </section>

        <section>
          <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Kontak</h2>
          <p>
            Pertanyaan soal syarat ini bisa dikirim ke
            <a href="mailto:contact@nursawaluddin.my.id" class="text-primary hover:underline">contact@nursawaluddin.my.id</a>.
          </p>
        </section>
      </div>
    </div>
  </div>
</template>
