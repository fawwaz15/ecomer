const productGrid = document.getElementById('product-grid');

async function getProducts() {
    productGrid.innerHTML = '<div class="status-info">Memuat produk...</div>';

    try {
        const response = await fetch('https://dummyjson.com/products');

        if (!response.ok) {
            throw new Error('Gagal mengambil data dari server');
        }

        const data = await response.json();
        
        renderProducts(data.products);

    } catch (error) {
        console.error('Error:', error);
        productGrid.innerHTML = `
            <div class="error-box">
                <strong>Gagal memuat produk!</strong><br>
                Periksa koneksi internet Anda.
            </div>
        `;
    }
}

function renderProducts(products) {
    productGrid.innerHTML = '';

    if (products.length === 0) {
        productGrid.innerHTML = '<div class="status-info">Produk tidak ditemukan.</div>';
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';

        card.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">
            <div class="card-category">${product.category}</div>
            <div class="card-title">${product.title}</div>
            <div class="card-desc">${product.description}</div>
            <div class="card-price">$${product.price.toFixed(2)}</div>
        `;

        productGrid.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', getProducts);