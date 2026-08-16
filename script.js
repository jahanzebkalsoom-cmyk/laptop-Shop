const products = [
  {
    id: 1,
    brand: 'Dell',
    model: 'Inspiron 15 3525',
    ram: '8GB',
    ssd: '512GB',
    price: 150000,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    brand: 'HP',
    model: 'Pavilion 14',
    ram: '16GB',
    ssd: '512GB',
    price: 175000,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    brand: 'Lenovo',
    model: 'Yoga Slim 7',
    ram: '16GB',
    ssd: '1TB',
    price: 220000,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    brand: 'Apple',
    model: 'MacBook Air M2',
    ram: '8GB',
    ssd: '256GB',
    price: 325000,
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    brand: 'Dell',
    model: 'XPS 13',
    ram: '16GB',
    ssd: '512GB',
    price: 285000,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 6,
    brand: 'HP',
    model: 'EliteBook 840',
    ram: '16GB',
    ssd: '1TB',
    price: 245000,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
];

const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const brandButtons = Array.from(document.querySelectorAll('.brand-filter'));

let activeBrand = 'All';
let searchQuery = '';

function formatPrice(price) {
  return `Rs ${price.toLocaleString()}`;
}

function buildWhatsAppUrl(product) {
  const text = `Hi I want info about ${product.brand} ${product.model}`;
  return `https://wa.me/923189299154?text=${encodeURIComponent(text)}`;
}

function renderProducts() {
  const filtered = products.filter((product) => {
    const matchesBrand = activeBrand === 'All' || product.brand === activeBrand;
    const matchesSearch = product.model.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBrand && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div class="col-span-full rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-700 shadow-sm">
        <p class="text-xl font-semibold">No laptops match your search.</p>
        <p class="mt-2 text-sm text-slate-500">Try a different brand or model keyword.</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (product) => `
      <article class="product-card overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
        <img src="${product.image}" alt="${product.brand} ${product.model}" class="h-56 w-full object-cover" />
        <div class="p-6">
          <div class="mb-3 flex items-center justify-between gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            <span>${product.brand}</span>
            <span>${formatPrice(product.price)}</span>
          </div>
          <h3 class="text-xl font-semibold text-slate-900">${product.model}</h3>
          <div class="mt-4 space-y-2 text-sm text-slate-600">
            <p><strong>RAM:</strong> ${product.ram}</p>
            <p><strong>SSD:</strong> ${product.ssd}</p>
          </div>
          <a href="${buildWhatsAppUrl(product)}" target="_blank" rel="noreferrer" class="mt-6 inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">Order on WhatsApp</a>
        </div>
      </article>
    `
    )
    .join('');
}

function updateActiveBrand(button) {
  activeBrand = button.dataset.brand;
  brandButtons.forEach((btn) => btn.classList.toggle('active', btn === button));
  renderProducts();
}

brandButtons.forEach((button) => {
  button.addEventListener('click', () => updateActiveBrand(button));
});

searchInput.addEventListener('input', (event) => {
  searchQuery = event.target.value;
  renderProducts();
});

clearSearch.addEventListener('click', () => {
  searchQuery = '';
  searchInput.value = '';
  renderProducts();
});

renderProducts();
