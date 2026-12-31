export const useProducts = () => {
    const products = [
        {
            id: 1,
            title: 'Lenovo IdeaPad Slim 3i 14" Intel Core i3-1315U',
            price: 'Rp9.223.730',
            description: 'Laptop 14 inci Full HD dengan Intel Core i3-1315U, RAM 8GB, SSD 512GB, Windows 11 Home, dan Microsoft Office. Cocok untuk kerja kantoran, kuliah, dan administrasi. Harga dengan voucher di Shopee, cek harga terbaru di halaman produk.',
            image: '/images/lenovo-ideapad-slim-3i.svg',
            link: 'https://s.shopee.co.id/40jIDHvlHX',
            platform: 'Shopee',
            tags: ['Laptop', 'Kerja', 'Kuliah'],
            color: 'bg-orange-500'
        }
    ]

    return {
        products
    }
}
