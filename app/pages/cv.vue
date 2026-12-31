<script setup>
definePageMeta({ layout: 'home' })
useHead({
  title: 'CV - Nur Sawaluddin',
  meta: [{ name: 'description', content: 'CV Nur Sawaluddin, S.Pd — IT Technical Support di STAH Dharma Nusantara Jakarta.' }]
})
const cvPdf = 'data:application/pdf;base64,JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgOCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgNyAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0F1dGhvciAoTnVyIFNhd2FsdWRkaW4pIC9DcmVhdGlvbkRhdGUgKEQ6MjAyNjEyMzEyMTI1NDErMDcnMDAnKSAvQ3JlYXRvciAoXCh1bnNwZWNpZmllZFwpKSAvS2V5d29yZHMgKCkgL01vZERhdGUgKEQ6MjAyNjEyMzEyMTI1NDErMDcnMDAnKSAvUHJvZHVjZXIgKFJlcG9ydExhYiBQREYgTGlicmFyeSAtIFwob3BlbnNvdXJjZVwpKSAKICAvU3ViamVjdCAoXCh1bnNwZWNpZmllZFwpKSAvVGl0bGUgKENWIE51ciBTYXdhbHVkZGluIC0gSVQgVGVjaG5pY2FsIFN1cHBvcnQpIC9UcmFwcGVkIC9GYWxzZQo+PgplbmRvYmoKNyAwIG9iago8PAovQ291bnQgMSAvS2lkcyBbIDQgMCBSIF0gL1R5cGUgL1BhZ2VzCj4+CmVuZG9iago4IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDI2MzEKPj4Kc3RyZWFtCkdiITtlPj5zUyclWSFTQmtcMlE7MSozcC5uYT1SLCNBKzcnOVAwR0txaVs6QGdkckZBWkckYD9lYyw/L2c5Ry0xIVJIPiEzXj8halssJG0vOFk7ZGchcz0lQHFTLnNpYz1jWTIxQlY3K0NeJiY2RDQnLnJqbTsmaCc9UE8lQENrUlFRM0VqbWwpJW05cGAocFA3Yy0nZCNCXSs/TD1aW2QxQW5qcDZhZjFwNF1zI0xKbSIkVjlKP25nQDlPcUwyX0huUm5wO0ZDNXAtZ01WWVZQdEwiUktqcl5HOE1pVTdwISo8Mi0qTnBSYzRraz1HcEVHYSRAVDRxXXU6OT1WLm9VWklrPXEjJHQnP2Epb1FUVGs2XF9YLGNkNlMvcEJrZCoqUFklU2RVWzhCPl4+OjVfXSc4bSlNXWtYViM/PkJbRXVlM3BIS1hOUmJxdXEiMXVPbTpdRHRiaG9fdGpzIS9zLDVjPFNcPGNXaydGPj48NmtEaWNnLl5YazMsT2hPTkxRZ2BHYSNAMk1oZ2drP24zYEI/dFEuTmJdYSdXXWdlJXJQSD1PdSlwXWlZZzVuWGYnQTU2KFdELFouZGFAL0svLGZDZVk4U1UsKyVJJnQiR1xIPUwsN1RTNCswOGl1KW91bnUtNzg5IlglIi1tMjlJJDEpRVJUTkM8ZSk+Ljg9N1ssPSliRyc9ajE7Wmp1Yio+WjA6Mi9CKkYmcWgha3JZYj1IKT9SI1ZCVTg6aVRKUDtPdEgnKDYiZChwRmFzSDxoajtrLlIuI0dWOFQ3WSFKMDMsMTEtKkhOP25iOCcxQCRJJFFcMl4iK0IiLDgoWlQ9aDAqPjVPXGVvJGZpNiNOWmRFUVtgajVUSGExWScrWixqcmEzUmgkKDhGVkFNZCk+Jio8aUlUSW5UczRyIipDcGJrTCtwX25jZklLWF1jdFZFMTctSy4qP140SmpMaidvRk9vKFFsY3RCaislYSZOQW1wM2xGIlVhNm1uMkhtIy1NOy4+MmptTDdkK1F1RlFpbiVuZUpuKyxoT2deRHVpQXMzKjpxXVJgKVB0Q2VMZzJyUEAsWUVbbT9cW1pDSzJAWHIsX19QOjFiPCxsIl9BRG05T3Q8RCI+TkdLQmQ/WDBCJ0dqZyg7RGM1JWNpV0tIM0NqV2VXLWptLS1rUmxyKzBoLyhfK0soRjg+Y1xjcGJPPnBdJkE1MGomZiZOcW1iS1xnRExcVldrZGE0MEtVa3BsPmhKOSJZQ2NdMShCZkxcSTVnLTA4Q1M6SlRtJzVuQj1IcDdXc0UhVjpENjlBOUtALi0qQEZkJGxpOzthTz5qMm1ndF9bXCwhaTc+MjpBI0xGRUhHVGVnWztJViRlX0RiSXFXKzdvW14wdW1dO0ApN2liW0wxQVNeRilvOTEvZWw7TnI/YWs7JmpAKVMqMmYjMShwMkMwJ1leQXJeSDJkZDZ1TmtAKVZSODRSQyJQM1hsJShPTWFTbSlFZlE4VzgvVSMuI1huI1BgPGduZjE0P25eWURYb006K1EkMk03Y1E1X0BtXCwuWjBKc3BSVDlLR0UqSnVySkdtUlAnOWUuYiYkMFElSCc5KjVDbkpqUVE9Jks2cUtIPjEkWDhRQFZQPkpBbSMzVy8+VldraXA2LHRKRShjZiZOOixUWFwsWS0jPG5kZkVEJVpaWV9IQDlQVCYjW2VoOEBzdTtgcUg1bFxhUDs/JkFVKF9nXmVqdGopPnJZZ1hHWD5RUllMRl9HNSY5MTg+X1k9X2g7UHQyJzswUWlNUCttY3Vbais8NFMtSkQyTlk6ZmdFRz0oTjNgY2h1P2c4aWFGSjFWS21QVzJEQ11ZZWtNODZtUGFyKUJwLkk0K2c/LVNZNW1GVWJRMWRGJSQqUiUqRkVtQyNSTXBySkwhMkMxOEc8L2JnbFkmSyhWTCFRXFFMJE1TVjxdbzg6WD8rNWdBO05OZzg0aDpHcVk7ZnFRNCEmSjdYbzQjbXE2VV1CMyIxb2hDRmosJTBmKC1LaVldJmpYSVNbOlhQIzI3ayYzaGwsMEsoVzw1JWQyTTRCVyIyNlc9X0NKSWpyWlFWdWxKPmJ1IWEzYlsyYl1EcFwqMmNfZVI7bUBuZ2szQjhfZyxSczBCSWNSJU8iRUBkNCk0REcoVEtYIVphYSFCQVBxVGludEZDNllNTzYrP0EwKnRAY0xXJEs6LTBWO103Q05nN2BKRWF1LGFFMW06cnQ9MmVFZmFgUF9tSiFAWWs/QmQ6R01CIjNIN08iQj0sJiphLUNnMXE6ODdqJ0kzcC0hblpAPSQ9LF9VVF83bSY/Py1pS1VxaFpfPylxKV9JVFwoJXU7VThbbXVQMi06Ul9mITxnanBDWmhHVlFrcUVjdHNPRCE6bk9aYCElKkxOQ3BYXU5WcTFtKz9VWFYkTk5JJjUyMGpBZi9eLENhN01lMWdFVkpuV3RXTjxxLGEpZGpwJVcnIlNMOWJNIW9bSGNTO3JPViw9PWZSRytuZDVhZD5iXl5SZD1eJSRqJ3BGNWZaJyNvRDxGcDtyVmMnbT5bRkJTR1cjUFZlNldvOCJTKi5ROms4OEk4UTluXE9kKlxuL2QmT0Y0JVJGWDpIUWtTIks0QUM+KlY+KV9xdTtSMTdRMVpsKilxTHAlTzNNTjE2XEJWOFdUTi5VWio2MGMjK18qcGZ1RkcnKjZGTCRAKC5qMiMqSChkQmAiUlI8KkYwXEBOXShhVyVVX1NaaExJMnFZdUpxX1AjJ2JTazYsWkpkN2U1NUc8XHMhWFJqJmR1Qj1fbCZgcFNaPUNbSEY3N0MhbD5AQXBEPVxDW2JTI2s5LmNKblBEXipaPFhsZkkxR2kxblpNJXQxcmJbLSFmbDkmO0M1RHQ+KXFrLWNBZ2ZOUGgtKUtRI0ZLMHNOTkJuXSMrc0tKZ2UzLC1yMlNGUSVGIU9hZHJOblBbLHFoIjxQS1Q3JkkxUkJNOGVAJmdhNWBzNnA2UTRdVC0vZ3I3YihhRl1GWCskLW86XzNuUUZAKEh0KFlGSUM2ZlR1I3IkcVgoX2NaOjBWT15aVE0xO3I/OkdhOTtAY1pJWCRaIyFqZkZMRkhuW0hsWSxnX2p1NWAyV2hCXTozZUM7UWxxW187SnEhNj9PYS0+XFZpNU1SYDhOYD0ublxOLzk9Z0hbPTkwI1lVM00ibTFDNSwsU00qVkJWPDJuMXVaZ2ktbzpsRHEvQFVHPWRsN2gha3RnPEVkPCUzZ0BNJz1Oak09WFdrbWVoOSsmaEZBSihiUUxwPEUqTWVrXyVwXTprOV9fLGp0aUxDQy9PLllsIltbWmEsQll1KWQnOVByYU1HNXM0RkM2ckRXMVsoZDNPW2cqY2ZWLDFGTG9LLF0rX2xtWmVEVWFlVTk8TjtJTiNxcFNwOk81LyohVzQvZi9FWCkiYF9bK0k9bDk2YUdpXENlPSNRZGcva0JcPkIvW01JRDldbmQtZSxDL1JjbUtwVXVecmJJdS1sYiZ+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDkKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDYxIDAwMDAwIG4gCjAwMDAwMDAxMDIgMDAwMDAgbiAKMDAwMDAwMDIwOSAwMDAwMCBuIAowMDAwMDAwMzIxIDAwMDAwIG4gCjAwMDAwMDA1MjQgMDAwMDAgbiAKMDAwMDAwMDU5MiAwMDAwMCBuIAowMDAwMDAwOTAwIDAwMDAwIG4gCjAwMDAwMDA5NTkgMDAwMDAgbiAKdHJhaWxlcgo8PAovSUQgCls8YmE5NzA3ZTNhM2E4MWI4ZjliODllNDhmNTIzMzQzYmY+PGJhOTcwN2UzYTNhODFiOGY5Yjg5ZTQ4ZjUyMzM0M2JmPl0KJSBSZXBvcnRMYWIgZ2VuZXJhdGVkIFBERiBkb2N1bWVudCAtLSBkaWdlc3QgKG9wZW5zb3VyY2UpCgovSW5mbyA2IDAgUgovUm9vdCA1IDAgUgovU2l6ZSA5Cj4+CnN0YXJ0eHJlZgozNjgxCiUlRU9GCg=='
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300">
    <AppNavbar class="fixed top-6 w-full z-50" />
    <section class="relative pt-32 pb-24 lg:pt-40 overflow-hidden">
      <div class="container mx-auto px-6 relative z-10">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-12">
            <h1 class="text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">Nur Sawaluddin, S.Pd</h1>
            <p class="text-lg text-primary font-semibold mb-4">IT Technical Support</p>
            <p class="text-slate-600 dark:text-slate-400 mb-8">
              Bogor, Jawa Barat |
              <a href="tel:+628176766613" class="hover:text-primary">0817-6766-613</a> |
              <a href="mailto:nursawaluddin01@gmail.com" class="hover:text-primary">nursawaluddin01@gmail.com</a> |
              nursawaluddin.my.id
            </p>
            <a :href="cvPdf" download="CV-Nur-Sawaluddin.pdf" class="inline-block px-8 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all shadow-lg shadow-primary/25 hover:-translate-y-1">
              Unduh CV (PDF)
            </a>
          </div>

          <div class="space-y-12 text-slate-600 dark:text-slate-400 leading-relaxed">
            <div>
              <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Ringkasan</h2>
              <p>Staff IT di STAH Dharma Nusantara Jakarta sejak Juli 2025, mendukung sekitar 150 pengguna (mahasiswa, dosen, dan staf) serta mengelola seluruh layanan digital kampus: website, portal formulir, perpustakaan digital, inventaris, SIAK, dan LMS. Berpengalaman dalam troubleshooting perangkat dan jaringan, instalasi serta pemantauan LAN/Wi-Fi, pengelolaan server Linux dan hosting, backup, keamanan, dan dokumentasi teknis.</p>
            </div>

            <div>
              <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">Pengalaman Kerja</h2>
              <div class="mb-8">
                <div class="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 class="text-lg font-bold text-slate-900 dark:text-white">Staff IT — STAH Dharma Nusantara Jakarta</h3>
                  <span class="text-sm font-bold text-primary">Juli 2025 – sekarang</span>
                </div>
                <ul class="list-disc pl-5 space-y-2">
                  <li>Memberikan dukungan teknis dan troubleshooting perangkat komputer, printer, dan jaringan internet untuk ±150 mahasiswa, dosen, dan staf.</li>
                  <li>Instalasi, konfigurasi, pemantauan, dan pemeliharaan jaringan kampus: 5 access point, 2 router, dan 2 switch (LAN dan Wi-Fi).</li>
                  <li>Mengelola dan memelihara server berbasis Linux, web server Nginx dan Apache, VPS, NAS, database, serta layanan hosting.</li>
                  <li>Mengelola seluruh sistem digital kampus: website kampus, portal formulir akademik, perpustakaan digital (OPAC dan e-book), inventaris digital, Sistem Informasi Akademik (SIAK), LMS, dan repository digital.</li>
                  <li>Mengelola akses pengguna, konfigurasi SSL, backup data, pemantauan keamanan, serta monitoring performa server untuk menjaga ketersediaan layanan.</li>
                  <li>Menyusun dokumentasi teknis dan panduan penggunaan aplikasi, serta memberikan pendampingan kepada pengguna sistem informasi.</li>
                </ul>
              </div>
              <div>
                <div class="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 class="text-lg font-bold text-slate-900 dark:text-white">WordPress Developer (Freelance) — Dandy Guest House</h3>
                  <span class="text-sm font-bold text-primary">Juli 2021 – September 2021</span>
                </div>
                <ul class="list-disc pl-5 space-y-2">
                  <li>Merancang, mengembangkan, dan memelihara situs web perusahaan menggunakan WordPress, termasuk tema, plugin, hosting, dan domain.</li>
                  <li>Membuat desain dan konten situs web sesuai merek dan tujuan bisnis, serta melakukan pemeliharaan, pembaruan, dan perbaikan keamanan situs.</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">Pendidikan</h2>
              <ul class="space-y-3">
                <li><strong class="text-slate-900 dark:text-white">Sekolah Tinggi Agama Hindu Dharma Nusantara Jakarta</strong> (2022 – 2026) — S1 Pendidikan Agama Hindu. Selama masa studi tetap aktif mengerjakan website dan sistem digital kampus/komunitas</li>
                <li><strong class="text-slate-900 dark:text-white">SMK Nusa Widya Mandiri Bogor</strong> (2015 – 2018) — Teknik Komputer dan Jaringan</li>
              </ul>
            </div>

            <div>
              <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">Keahlian</h2>
              <ul class="space-y-3">
                <li><strong class="text-slate-900 dark:text-white">Administrasi:</strong> input dan pengelolaan data, dokumentasi, penyusunan panduan dan laporan, pengelolaan akun pengguna, koordinasi operasional</li>
                <li><strong class="text-slate-900 dark:text-white">Microsoft Office:</strong> Word, Excel, Outlook, PowerPoint</li>
                <li><strong class="text-slate-900 dark:text-white">Jaringan:</strong> LAN, Wi-Fi, router, switch, access point; pemantauan dan pemeliharaan jaringan</li>
                <li><strong class="text-slate-900 dark:text-white">Server &amp; Sistem:</strong> Linux, Nginx, Apache, VPS, NAS, database, hosting, SSL, backup, keamanan server</li>
                <li><strong class="text-slate-900 dark:text-white">Pengembangan Web:</strong> WordPress, PHP, Laravel, JavaScript, MySQL</li>
                <li><strong class="text-slate-900 dark:text-white">Bahasa:</strong> Indonesia (aktif), Inggris (dasar)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    <AppFooter />
  </div>
</template>
