export const useProjects = () => {
    const projects = [
        {
            slug: 'website-kampus-stahdnj',
            title: 'Website Kampus STAH Dharma Nusantara Jakarta',
            client: 'STAH Dharma Nusantara Jakarta',
            company: 'STAH Dharma Nusantara Jakarta',
            type: 'Website Institusi',
            year: '2023–sekarang',
            description: 'Website resmi kampus STAH Dharma Nusantara Jakarta: profil program S1 dan S2, warta kampus, dan Portal Layanan Digital Mahasiswa yang menghubungkan LMS, SIAK Akademik, Perpustakaan Digital, Jurnal OJS, Cloud Drive, dan Webmail dalam satu pintu akses.',
            image: '/images/website-kampus-stahdnj.svg',
            tech: ['WordPress'],
            link: 'https://stahdnj.ac.id/',
            tech_stack: 'WordPress',
            short_desc: 'Website resmi kampus dengan portal layanan digital mahasiswa: LMS, SIAK, perpustakaan, jurnal, drive, dan webmail.',
            color: 'bg-blue-600',
            tags: ['WordPress', 'Website Kampus'],
            internal_link: '/projects/website-kampus-stahdnj'
        },
        {
            slug: 'forms-stahdnj',
            title: 'Forms STAH DNJ',
            client: 'STAH Dharma Nusantara Jakarta',
            company: 'STAH Dharma Nusantara Jakarta',
            type: 'Platform Formulir Akademik',
            year: '2023–sekarang',
            description: 'Platform formulir akademik terintegrasi untuk membuat formulir, memantau tanggapan, dan mengelola analitik data akademik. Dipakai untuk formulir PMB, kuesioner dosen, presensi kegiatan, dan survei mahasiswa, dengan fitur Multi-Page & Focus Mode, impor pertanyaan dari teks/CSV Excel, ekspor Excel, dan webhook yang tersinkron ke SIAKAD.',
            image: '/images/forms-stahdnj.svg',
            tech: ['Formulir Akademik', 'Webhook', 'Analitik Data'],
            link: 'https://forms.stahdnj.ac.id/',
            tech_stack: 'Platform Formulir Akademik, Webhook, Analitik',
            short_desc: 'Platform formulir akademik terintegrasi: PMB, kuesioner, presensi, dan survei, dengan ekspor Excel dan webhook ke SIAKAD.',
            color: 'bg-indigo-600',
            tags: ['Formulir Akademik', 'Webhook', 'Analitik'],
            internal_link: '/projects/forms-stahdnj'
        },
        {
            slug: 'perpustakaan-digital',
            title: 'Perpustakaan Digital STAH DNJ',
            client: 'STAH Dharma Nusantara Jakarta',
            company: 'STAH Dharma Nusantara Jakarta',
            type: 'Sistem Perpustakaan',
            year: '2023–sekarang',
            description: 'Portal Perpustakaan STAH Dharma Nusantara Jakarta dengan katalog OPAC online dan e-book digital. Mahasiswa dan dosen bisa mencari koleksi buku, skripsi, dan referensi ilmiah, melihat koleksi terkini, dan mengakses layanan pustaka secara daring.',
            image: '/images/perpustakaan-stahdnj.svg',
            tech: ['Katalog OPAC', 'E-Book Digital'],
            link: 'https://perpus.stahdnj.ac.id/',
            tech_stack: 'Katalog OPAC, E-Book Digital',
            short_desc: 'Katalog OPAC online dan e-book digital Perpustakaan STAH Dharma Nusantara Jakarta.',
            color: 'bg-violet-500',
            tags: ['OPAC', 'E-Book', 'Perpustakaan'],
            internal_link: '/projects/perpustakaan-digital'
        },
        {
            slug: 'banjar-hitakarma',
            title: 'Banjar Hitakarma – SDHD Pondok Gede',
            client: 'SDHD Banjar Hitakarma Pondok Gede',
            company: 'SDHD Banjar Hitakarma',
            type: 'Website Komunitas',
            year: 'Aktif',
            description: 'Website komunitas umat Hindu Dharma di Pondok Gede: profil banjar, empat pilar kegiatan (keagamaan, sosial & suka duka, seni & budaya Bali, pendidikan pasraman), berita dan pengumuman, kalender Hindu, jadwal kegiatan, serta galeri dan pustaka banjar.',
            image: '/images/banjar-hitakarma.svg',
            tech: ['Website Komunitas'],
            link: 'https://banjarhitakarma.org/',
            tech_stack: 'Website Komunitas',
            short_desc: 'Website komunitas Banjar Hitakarma Pondok Gede: profil, kegiatan, berita, kalender Hindu, dan pustaka banjar.',
            color: 'bg-fuchsia-600',
            tags: ['Website Komunitas', 'Organisasi'],
            internal_link: '/projects/banjar-hitakarma'
        },
        {
            slug: 'inventaris-digital',
            title: 'Inventaris Digital',
            client: 'STAH Dharma Nusantara Jakarta',
            company: 'Yayasan Dharma Nusantara',
            type: 'Sistem Manajemen',
            year: '2025',
            description: 'Sistem manajemen inventaris komprehensif yang dirancang untuk memperlancar pelacakan aset dan pelaporan, menggunakan Google Apps Script untuk integrasi yang mulus.',
            image: '/images/inventaris-umum.svg',
            tech: ['Next.js', 'Google Apps Script'],
            link: 'https://inventaris.stahdnj.ac.id/',
            tech_stack: 'Next.js, Google Apps Script',
            short_desc: 'Sistem manajemen aset dan inventaris terintegrasi Google Sheets untuk pengelolaan data yang mudah.',
            color: 'bg-blue-500',
            tags: ['Next.js', 'Google Apps Script'],
            internal_link: '/projects/inventaris-digital',
            showcase_images: [
                '/images/inventaris-showcase.png',
                '/images/inventaris-showcase-2.png',
                '/images/inventaris-showcase-3.png',
                '/images/inventaris-showcase-4.png'
            ]
        }
    ]

    const getProjectBySlug = (slug) => {
        return projects.find(p => p.slug === slug) || null
    }

    return {
        projects,
        getProjectBySlug
    }
}
