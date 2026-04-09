'use strict';

const API = '/api/products';

async function fetchProducts() {
  const res = await fetch(API);
  return res.json();
}

async function addProduct(data) {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return { ok: res.ok, data: await res.json() };
}

async function deleteProduct(id) {
  const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
  return res.ok;
}

function renderProducts(products) {
  const list = document.getElementById('product-list');
  if (products.length === 0) {
    list.innerHTML = '<p class="empty-state">No products yet. Add one above.</p>';
    return;
  }
  list.innerHTML = products
    .map(
      (p) => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-info">
        <h3>${escapeHtml(p.name)}</h3>
        <span class="code">${escapeHtml(p.code)}</span>
        ${p.description ? `<p class="desc">${escapeHtml(p.description)}</p>` : ''}
      </div>
      <button class="delete-btn" title="Delete" data-id="${p.id}">&#x2715;</button>
    </div>`
    )
    .join('');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showMessage(text, type) {
  const el = document.getElementById('form-message');
  el.textContent = text;
  el.className = `message ${type}`;
}

async function init() {
  const form = document.getElementById('product-form');
  const list = document.getElementById('product-list');

  renderProducts(await fetchProducts());

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const code = form.code.value.trim();
    const description = form.description.value.trim();

    const { ok, data } = await addProduct({ name, code, description });
    if (ok) {
      showMessage('Product added successfully.', 'success');
      form.reset();
      renderProducts(await fetchProducts());
    } else {
      showMessage(data.error || 'Failed to add product.', 'error');
    }
  });

  list.addEventListener('click', async (e) => {
    if (e.target.classList.contains('delete-btn')) {
      const id = parseInt(e.target.dataset.id, 10);
      if (await deleteProduct(id)) {
        renderProducts(await fetchProducts());
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
