<script setup>
definePageMeta({
  layout: 'default'
})

useHead({
  title: 'Kebijakan Privasi - Nur Sawaluddin',
  meta: [
    { name: 'description', content: 'Kebijakan privasi situs portofolio Nur Sawaluddin.' }
  ]
})
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300 pt-32 pb-20">
    <div class="container mx-auto px-6 max-w-3xl">
      <h1 class="text-4xl font-bold text-slate-900 dark:text-white mb-4">Kebijakan Privasi</h1>
      <p class="text-sm text-slate-400 mb-10">Terakhir diperbarui: Desember 2026</p>

      <div class="space-y-8 text-slate-600 dark:text-slate-400 leading-relaxed">
        <section>
          <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Data yang dikumpulkan</h2>
          <p>
            Situs ini adalah portofolio pribadi. Data pribadi hanya dikumpulkan kalau kamu
            mengirim pesan lewat form kontak, yaitu nama, alamat email, dan isi pesan yang
            kamu tulis sendiri.
          </p>
        </section>

        <section>
          <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Penggunaan data</h2>
          <p>
            Data dari form kontak hanya dipakai untuk membalas pesanmu dan membahas
            kebutuhan project. Data tersebut tidak dijual dan tidak dibagikan ke pihak
            lain untuk keperluan pemasaran.
          </p>
        </section>

        <section>
          <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Link affiliate</h2>
          <p>
            Halaman Store berisi link affiliate ke marketplace. Kalau kamu membeli lewat
            link tersebut, saya bisa menerima komisi kecil tanpa biaya tambahan buatmu.
            Transaksi dan data pembelianmu dikelola sepenuhnya oleh marketplace terkait,
            mengikuti kebijakan privasi mereka.
          </p>
        </section>

        <section>
          <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Kontak</h2>
          <p>
            Pertanyaan soal kebijakan ini bisa dikirim ke
            <a href="mailto:contact@nursawaluddin.my.id" class="text-primary hover:underline">contact@nursawaluddin.my.id</a>.
          </p>
        </section>
      </div>
    </div>
  </div>
</template>
