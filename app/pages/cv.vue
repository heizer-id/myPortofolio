<script setup>
definePageMeta({ layout: 'home' })
useHead({
  title: 'CV - Nur Sawaluddin',
  meta: [{ name: 'description', content: 'CV Nur Sawaluddin, S.Pd — IT Technical Support di STAH Dharma Nusantara Jakarta.' }]
})
const cvPdf = 'data:application/pdf;base64,JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgOCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgNyAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0F1dGhvciAoTnVyIFNhd2FsdWRkaW4pIC9DcmVhdGlvbkRhdGUgKEQ6MjAyNjEyMzAyMTEwNDIrMDcnMDAnKSAvQ3JlYXRvciAoXCh1bnNwZWNpZmllZFwpKSAvS2V5d29yZHMgKCkgL01vZERhdGUgKEQ6MjAyNjEyMzAyMTEwNDIrMDcnMDAnKSAvUHJvZHVjZXIgKFJlcG9ydExhYiBQREYgTGlicmFyeSAtIFwob3BlbnNvdXJjZVwpKSAKICAvU3ViamVjdCAoXCh1bnNwZWNpZmllZFwpKSAvVGl0bGUgKENWIE51ciBTYXdhbHVkZGluIC0gSVQgVGVjaG5pY2FsIFN1cHBvcnQpIC9UcmFwcGVkIC9GYWxzZQo+PgplbmRvYmoKNyAwIG9iago8PAovQ291bnQgMSAvS2lkcyBbIDQgMCBSIF0gL1R5cGUgL1BhZ2VzCj4+CmVuZG9iago4IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDI0ODQKPj4Kc3RyZWFtCkdiITtlYkF1PnUnJkVGOEg4Vk5tMHRbWUhYTGZASG0pNjJAPnBXSXBoMDkkWVlRUmxNMjEzPl5lYyM4V0ouRyNRKmZSM2lAW0FbcCtPVCFNaDU6Y2shWD0pZXEwUzUoSSUla25UKlomQkFlLi5DaDFqVCJZJUFMTV0tLEBeTmkqaG5qZFArUVtWZjJ1TlVQaTFEWVVDITNNO1NPMio7dCZiNldMNUw0Ijh0Ri09aC0iZ1w+K1FzYE4iVkJaS1gtPDFPIUlBNiRXTUtsLWVXKScwITBSSksrXlAyP2FwcT11VWE1P0knWWxobEhoJWhXOSNJYGdNKDQjIm1XQjdLdShhXWpILCNJT0NCRWc5JD1KXkMyZis6dVA5cFYsL11XZDdQYEhKSm4uOlMudUt1J0ZqVmppNmc6Kk43IiRYR1dDWU5SR0U1JVZuZ2ZBSGtcSjU4IyItJVBWcm41JnVgQC8uXDtrXidFL2REX010OCgvcUAzWz4xKlQ0TEBiPiRrZ15uTCsiaj1tKDJlXCVGP0khdFNlakZEcWZJS2RWOTNrMj5mWHFmN2hBMz4vUUVVNzgjdWk9NGRyY2lbTjFxc0FaIUxwSCR0N1sjTDdfZi5VIiZcLWZiaE1ZTz8lNGVDRWtzO1k/SlcwL3RVTi5xVlNYdFo4KztnQiNXOFdMWjVCaGEjKjhQQE4zQyZwIT9vJD1GK2pWbCtdUkdHdT1PTXMwXnVVTThLWDlWcD5jcWIzOm1iMmM5aFMvNzlYXj5OLSYkcTZkTVFsJTIkX1VHZFlxOz5VYV4sdWEtbj8iPWxyakU/YUY0LEFMMS09MzBfbTYpOlBgYCR0MGJOW1RxX2FWImx1QzJIQGpRVmAtVjNqW0ZoWTRdOHIxZyR1NSYucXRubEVRU1pGZm5NczFVOSVgXlJhO2QkR2siMmZmMU1AVyxvK2IxMXVdKy5gPSlvO24kYkYrL0kuVzlHKD9KWk09KTBiSy9jTEdwcC8nKDlkRSkhIjlvVElOZVw4V3JvUDplaXQrWy8qQSprLVxRSUNDZGAkZVEiYCxxJjY6W2Nra0Y8OyUmZDN1bFphRSVPczNDMFUrQyYvTTglTEc7QyVYaUcyMTs+Tjo6SkBRSlkzMl1VUilORld0XjJWZG1bTVljckRDbVFoWSoyS2lVZmZccS1nTVNZZjdRP2YlWERRTCteSTxqRytYU18+XE5lX0dMUTc4OXM0P1xbViJoL0VHKT01Um5NNGZmVCwvOlIkKEVyODFuXjBiO2s0VF9CN1JOPFVbbF9VITo5aF9hY2pgRVAqYSliODwlWCpQWSVCU2VBVTBYTzQwODU+MFxYOEhBIyQsQEk1QVdoOmxEa1w0IUhBOkgyIXJfOTBtNCshKHUsZU5QO15mcjA+KTlvZVArIm9IPlViOXEmSTYvJVNMMHUiO2UvJ0AtdChZKVVdRS9KZUxmW25vI3MtKW9CRD06JCp1QydbZ3R0TXEoPW0xXSdYQmw7O2E4bldaZkJsYl5BKk1NYF4vcWhhcyE2cCI6WENRO0NcPFYwKVZsUTUscikjI2tXMkhJRWJYMkJlUSkoK20xMC5IYiNDRTxQZFVyMD4hLSVQNT8oTzYzWm82PWE5RyVlMkJrbiFVREUna0VsVlNSYltUYSRdaC4sWlgqXjtvcWk3S3FcPzxuJUBgcE9MaW5Qb3MrKCU6b3AjOz5RQFxgbyZQMEJ1Q1cqX3UxXHQlPChdIkJKPSRUOlBHK0Y2U09nIkZCU3NCamE2YFNuUWRRN2FrOCFrR2FbWz4uJioiSVg1SUMyRFVxcWdCU2YxYjgpPlhfTSpPYXNSPk8wLj5HZ2lnN0tDb0lAIms9XSdPSDtEKjRLclhBdSYkNU1TKlo1MyhqRmhyMiFbSlRIX0B1ImAvN3A5JDhcImIzUTxFPzAlMCM3OW4yNlBMRnJRMlhLPXJrcmkpTy5gQnBnbjoxZHQyP2lpXjNST0VQJ2wtLj00NSsjTmxhYFpoT05AO25xPUhyJiROKU4tcEhSUnQ4cXQpYk84WVgyZDUyWVZpZlxgMVNBXENDWk1nOkxscnJZKmgxKUFXZypPVy4kc3RKYlBdMzBuIm1aYldWaj8+cWAjNVBuPWlgTHQ+U200RipvPlEzRGtSbkJNXzFtW2YjVzg6MTctRmpkMDQ5N2ooMjYzRyhwQlpfS2VUM0diJyUmO25JMiYwXF0lZTxVakM0UTNeWXM9JWRPSmU4OzE8WXBgNm5uJiM1Q1olJTJUSkIwKS8kOGxfPiQ0S1FzTGc1a0w7aDVSXFw9c3NPYlpTMm9kY3NcS19qaE5gZShFKTdYNjNIUVZYPElHPmVhTytGWFReKU5PN2JQZ1s5V3QpJVp1M0dPSTQ9OCFnIio1KTIlbm4qODNvcFFodU0ickl1R09BaSM4akRaLVhEVDZLNVRqaFFgVCRwIyIiJXRkMDF0dVAjUCY7RyRZbW1tRUwzXk8lSCpiR0NKU1U5L2lWOWlcOE11KFcrPSZaLltQJGklIztOWis4USFNQFllO2hJLFNIZVJQOVhERSM3XV0lazV0LD88bDBMJFAzQTtAcj41IW9LMDRfQE1wYjtraCYoJSFJQVgqJ1JxQC5rKUNYVTolNEw1QzVTPSRdaU5KJDpKSFYhOiVJXj02Z1QwPCtHZ3JWcThSU0tGb1w7PWYjJURjIXFybyJFTEBKMVxgNnBebVthJiVdNlVnNV1LUygsNW1MZSVPaHRuaydELWp0PGleTkIwKiE2M1Vxb0RXbCQvKEReLEwmWGJQYk1Ab05eQTxLRWAsYnBPXTlTcC82QTkqST1TOUFbPCJxWEJAcmklLmBBOUk+a2pfYEZGQnJzXWViNGZgdHMjJUEuTCFhcCRmYTVMTlFpLHBmZj89aSU6NGsjJDQjKSRvYFpjPFRROWJATF0zZic/ZDw1S101UGxOY2dyTzpOQi9Hb05OcDgjKD5qYjdRbUA9O3ItMUs0OUlWR09sYyQwczRKPjBVPi1wa1g0ZD9BN11KP0REUFpQMilMM20vKkJmVk5BPylxJGVlQ2lkb2wjTEg6bSdadWZlaSgxXSRUMkpJTiM4cj4yRT1RTk9ZVGU6R2l1IVJYPm9fRltOcG1FMDlgZFdQUkQzcGlVc2YiaFlZKjpaPFlvbjYoL1VxXSFmSUwtQTUpLzdldVQlTlFeXGsuSz5WcT9ERWpPKiFxS2BbMzFoViFnLWdkZTxpTmdrZUtMIyRiTFVecTRkKittSydhWzApX3MlY0NWUzVXai9obihNQ09vYD9jRiVwNGVpazV+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDkKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDYxIDAwMDAwIG4gCjAwMDAwMDAxMDIgMDAwMDAgbiAKMDAwMDAwMDIwOSAwMDAwMCBuIAowMDAwMDAwMzIxIDAwMDAwIG4gCjAwMDAwMDA1MjQgMDAwMDAgbiAKMDAwMDAwMDU5MiAwMDAwMCBuIAowMDAwMDAwOTAwIDAwMDAwIG4gCjAwMDAwMDA5NTkgMDAwMDAgbiAKdHJhaWxlcgo8PAovSUQgCls8ODczZDg5NDU5N2VjMTQ5NTk1ZGIzOTkyOGVhN2NjYjg+PDg3M2Q4OTQ1OTdlYzE0OTU5NWRiMzk5MjhlYTdjY2I4Pl0KJSBSZXBvcnRMYWIgZ2VuZXJhdGVkIFBERiBkb2N1bWVudCAtLSBkaWdlc3QgKG9wZW5zb3VyY2UpCgovSW5mbyA2IDAgUgovUm9vdCA1IDAgUgovU2l6ZSA5Cj4+CnN0YXJ0eHJlZgozNTM0CiUlRU9GCg=='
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
              <p>Staff IT di STAH Dharma Nusantara Jakarta sejak Juli 2025 dengan pengalaman troubleshooting perangkat komputer, printer, dan jaringan, dukungan teknis kepada dosen, mahasiswa, dan tenaga kependidikan, serta instalasi, konfigurasi, dan pemantauan LAN, Wi-Fi, router, switch, dan access point. Terbiasa mengelola server Linux, layanan hosting, akun pengguna, backup, keamanan, dokumentasi teknis, dan panduan penggunaan sistem.</p>
            </div>

            <div>
              <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">Pengalaman Kerja</h2>
              <div class="mb-8">
                <div class="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 class="text-lg font-bold text-slate-900 dark:text-white">Staff IT — STAH Dharma Nusantara Jakarta</h3>
                  <span class="text-sm font-bold text-primary">Juli 2025 – sekarang</span>
                </div>
                <ul class="list-disc pl-5 space-y-2">
                  <li>Menangani permasalahan perangkat komputer, printer, dan jaringan internet, serta memberikan dukungan teknis kepada dosen, mahasiswa, dan tenaga kependidikan.</li>
                  <li>Melakukan instalasi, konfigurasi, pemantauan, dan pemeliharaan jaringan LAN, Wi-Fi, router, switch, dan access point.</li>
                  <li>Mengelola dan memelihara server berbasis Linux, web server Nginx dan Apache, VPS, NAS, database, serta layanan hosting.</li>
                  <li>Mengelola Sistem Informasi Akademik (SIAK), Learning Management System (LMS), repository digital, dan aplikasi administrasi kampus.</li>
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
                <li><strong class="text-slate-900 dark:text-white">Sekolah Tinggi Agama Hindu Dharma Nusantara Jakarta</strong> (2022 – 2026) — S1 Pendidikan Agama Hindu</li>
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
                <li><strong class="text-slate-900 dark:text-white">Bahasa:</strong> Indonesia, Inggris</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    <AppFooter />
  </div>
</template>
