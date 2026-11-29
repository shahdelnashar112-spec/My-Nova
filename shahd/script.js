let navigateTo;

document.addEventListener('DOMContentLoaded', () => {
  // 1. التنقل بين الصفحات (الرئيسية - كل المنتجات - إضافة منتج - تفاصيل المنتج)
  const pages = {
    home: { el: document.getElementById('page-home'), title: 'الرئيسية' },
    products: { el: document.getElementById('page-products'), title: 'المنتجات' },
    'add-product': { el: document.getElementById('page-add-product'), title: 'إضافة منتج' },
    'product-details': { el: document.getElementById('page-product-details'), title: 'تفاصيل المنتج' }
  };

  const topPageTitle = document.getElementById('topPageTitle');
  const productsSubMenu = document.getElementById('productsSubMenu');
  const productsParentBtn = document.getElementById('productsParentBtn');

  navigateTo = function(pageKey) {
    Object.values(pages).forEach(p => p.el.classList.remove('active'));
    if (pages[pageKey]) {
      pages[pageKey].el.classList.add('active');
      topPageTitle.textContent = pages[pageKey].title;
    }

    document.querySelectorAll('.nav-item, .sub-item').forEach(item => item.classList.remove('active'));

    if (pageKey === 'home') {
      document.querySelector('.nav-item[data-page="home"]').classList.add('active');
      productsSubMenu.classList.remove('open');
    } else if (pageKey === 'products' || pageKey === 'product-details') {
      productsParentBtn.classList.add('active');
      productsSubMenu.classList.add('open');
      document.querySelector('.sub-item[data-page="products"]').classList.add('active');
    } else if (pageKey === 'add-product') {
      productsParentBtn.classList.add('active');
      productsSubMenu.classList.add('open');
      document.querySelector('.sub-item[data-page="add-product"]').classList.add('active');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  productsParentBtn.addEventListener('click', (e) => {
    e.preventDefault();
    productsSubMenu.classList.toggle('open');
    navigateTo('products');
  });

  document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.dataset.page);
    });
  });

  // 2. القوائم المنسدلة العلوية وفلتر التاريخ
  const dropdowns = [
    { btn: 'profileBtn', menu: 'profileMenu' },
    { btn: 'notifBtn', menu: 'notifMenu' },
    { btn: 'dateFilterBtn', menu: 'dateMenu' }
  ];

  dropdowns.forEach(({ btn, menu }) => {
    const btnEl = document.getElementById(btn);
    const menuEl = document.getElementById(menu);
    if (!btnEl || !menuEl) return;

    btnEl.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.dropdown-menu').forEach(m => {
        if (m !== menuEl) m.classList.remove('show');
      });
      menuEl.classList.toggle('show');
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('show'));
  });

  document.querySelectorAll('.date-option').forEach(option => {
    option.addEventListener('click', () => {
      document.querySelectorAll('.date-option').forEach(o => {
        o.classList.remove('active');
        const check = o.querySelector('.fa-check');
        if (check) check.remove();
      });
      option.classList.add('active');
      option.innerHTML += ' <i class="fa-solid fa-check"></i>';
      document.getElementById('selectedDateText').textContent = option.textContent.trim();
    });
  });

  // 3. تبويبات جدول آخر الطلبات في الرئيسية
  const orderTabs = document.querySelectorAll('#orderTabs .tab-btn');
  const orderRows = document.querySelectorAll('#ordersBody tr');

  orderTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      orderTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      orderRows.forEach(row => {
        row.style.display = (filter === 'all' || row.dataset.status === filter) ? '' : 'none';
      });
    });
  });

  // 4. الرسم البياني للمبيعات (Chart.js)
  const chartCanvas = document.getElementById('salesChart');
  if (chartCanvas && typeof Chart !== 'undefined') {
    const ctx = chartCanvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 0, 220);
    gradient.addColorStop(0, 'rgba(234, 179, 8, 0.35)');
    gradient.addColorStop(1, 'rgba(234, 179, 8, 0.0)');

    const chartDatasets = {
      7: {
        labels: ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
        data: [2100, 3200, 2800, 4100, 3900, 4800, 5200]
      },
      30: {
        labels: ['26 أكتو', '1 نوفم', '7 نوفم', '13 نوفم', '19 نوفم', '25 نوفم'],
        data: [3100, 4200, 3700, 4900, 4300, 5600]
      },
      90: {
        labels: ['سبتمبر', 'أكتوبر', 'نوفمبر'],
        data: [32000, 41000, 48500]
      }
    };

    const salesChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: chartDatasets[30].labels,
        datasets: [{
          label: 'المبيعات (ج.م)',
          data: chartDatasets[30].data,
          borderColor: '#ca8a04',
          backgroundColor: gradient,
          borderWidth: 2,
          fill: true,
          tension: 0.1,
          pointBackgroundColor: '#eab308',
          pointBorderColor: '#1e293b',
          pointRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { font: { family: 'Cairo', size: 11 }, color: '#64748b' } },
          y: {
            beginAtZero: true,
            grid: { color: '#f1f5f9' },
            ticks: {
              font: { family: 'Cairo', size: 11 },
              color: '#64748b',
              callback: (val) => val === 0 ? '0' : (val / 1000) + ' ك'
            }
          }
        }
      }
    });

    document.querySelectorAll('.chart-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const days = tab.dataset.days;
        salesChart.data.labels = chartDatasets[days].labels;
        salesChart.data.datasets[0].data = chartDatasets[days].data;
        salesChart.update();
      });
    });
  }

  // 5. بحث وفلترة جدول المنتجات + فتح تفاصيل المنتج عند الضغط على صف
  const productSearch = document.getElementById('productSearchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const statusFilter = document.getElementById('statusFilter');
  const productRows = document.querySelectorAll('#productsTableBody tr');

  function filterProducts() {
    const q = (productSearch.value || '').toLowerCase();
    const cat = categoryFilter.value;
    const st = statusFilter.value;

    productRows.forEach(row => {
      const matchText = row.textContent.toLowerCase().includes(q);
      const matchCat = cat === 'all' || row.dataset.category === cat;
      const matchStatus = st === 'all' || row.dataset.status === st;
      row.style.display = (matchText && matchCat && matchStatus) ? '' : 'none';
    });
  }

  productSearch.addEventListener('input', filterProducts);
  categoryFilter.addEventListener('change', filterProducts);
  statusFilter.addEventListener('change', filterProducts);

  productRows.forEach(row => {
    row.addEventListener('click', () => {
      const name = row.querySelector('.prod-title').textContent.trim();
      const sku = row.querySelector('.sku-badge').textContent.trim();
      const cat = row.dataset.category;
      const price = row.querySelector('.price').textContent.trim();
      const stock = row.querySelector('.stock-cell span').textContent.trim();

      document.getElementById('detailProdTitle').textContent = name;
      document.getElementById('detailProdSku').textContent = sku;
      document.getElementById('specName').textContent = name;
      document.getElementById('specCategory').textContent = cat;
      document.getElementById('specPrice').textContent = price;
      document.getElementById('specStock').textContent = stock + ' قطعة';
      document.getElementById('summaryCurrentStock').textContent = stock;

      navigateTo('product-details');
    });
  });

  // 6. تفاعلات صفحة إضافة منتج (عداد الحروف، المعاينة المباشرة، الخيارات، وحالة المنتج)
  const prodNameInput = document.getElementById('newProdName');
  const prodPriceInput = document.getElementById('newProdPrice');
  const prodDescInput = document.getElementById('newProdDesc');

  prodNameInput.addEventListener('input', () => {
    document.getElementById('livePreviewName').textContent = prodNameInput.value.trim() || 'اسم المنتج';
  });

  prodPriceInput.addEventListener('input', () => {
    const val = prodPriceInput.value;
    document.getElementById('livePreviewPrice').textContent = val ? `${Number(val).toLocaleString()} ج.م` : '— ج.م';
  });

  prodDescInput.addEventListener('input', () => {
    document.getElementById('descCharCount').textContent = prodDescInput.value.length;
  });

  // إضافة قيم جديدة لخيارات المقاس واللون
  function setupTagAdder(btnId, inputId, containerId) {
    const btn = document.getElementById(btnId);
    const input = document.getElementById(inputId);
    const container = document.getElementById(containerId);

    btn.addEventListener('click', () => {
      const val = input.value.trim();
      if (!val) return;
      const chip = document.createElement('span');
      chip.className = 'tag-pill';
      chip.innerHTML = `${val} <button type="button" onclick="this.parentElement.remove()">×</button>`;
      container.insertBefore(chip, input.parentElement);
      input.value = '';
    });
  }

  setupTagAdder('addSizeTagBtn', 'newSizeInput', 'sizeTags');
  setupTagAdder('addColorTagBtn', 'newColorInput', 'colorTags');

  // إضافة خيار جديد بالكامل
  document.getElementById('addCustomVariantBtn').addEventListener('click', function() {
    const newBox = document.createElement('div');
    newBox.className = 'variant-card';
    newBox.innerHTML = `
      <div class="variant-top">
        <input type="text" class="variant-title-input" placeholder="اسم الخيار (مثال: الخامة)" />
        <button type="button" class="remove-variant-btn" onclick="this.closest('.variant-card').remove()">حذف الخيار</button>
      </div>
      <div class="tags-container">
        <div class="add-tag-box">
          <input type="text" placeholder="قيمة جديدة" />
          <button type="button" onclick="addInlineTag(this)">إضافة</button>
        </div>
      </div>
    `;
    this.parentNode.insertBefore(newBox, this);
  });

  window.addInlineTag = function(btn) {
    const input = btn.previousElementSibling;
    const val = input.value.trim();
    if (!val) return;
    const chip = document.createElement('span');
    chip.className = 'tag-pill';
    chip.innerHTML = `${val} <button type="button" onclick="this.parentElement.remove()">×</button>`;
    btn.parentElement.parentElement.insertBefore(chip, btn.parentElement);
    input.value = '';
  };

  // أزرار مدة التجهيز
  document.querySelectorAll('.prep-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.prep-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('livePreviewPrep').textContent = `التجهيز: ${btn.dataset.prep}`;
    });
  });

  // كروت حالة المنتج (نشط / غير نشط)
  document.querySelectorAll('.status-radio-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.status-radio-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      const statusText = card.querySelector('input').value;
      const previewStatus = document.getElementById('livePreviewStatus');
      if (statusText === 'نشط') {
        previewStatus.className = 'pill green';
        previewStatus.innerHTML = '<i class="fa-solid fa-check"></i> نشط';
      } else {
        previewStatus.className = 'pill gray-pill';
        previewStatus.textContent = '• غير نشط';
      }
    });
  });

  // معاينة الصور المرفوعة
  const imagesInput = document.getElementById('productImagesInput');
  imagesInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files).slice(0, 5);
    document.getElementById('uploadedCountText').textContent = `${files.length}/5`;
    const slots = document.querySelectorAll('#uploadedSlots .slot-box');

    files.forEach((file, idx) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (slots[idx]) {
          const oldBadge = slots[idx].querySelector('.slot-badge');
          slots[idx].innerHTML = `<img src="${ev.target.result}" alt="صورة" />`;
          if (oldBadge) slots[idx].appendChild(oldBadge);
        }
        if (idx === 0) {
          document.getElementById('livePreviewImg').innerHTML = `<img src="${ev.target.result}" alt="معاينة" />`;
        }
      };
      reader.readAsDataURL(file);
    });
  });

  // حفظ المنتج والرجوع لصفحة المنتجات
  document.getElementById('addProductForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('تم حفظ المنتج بنجاح!');
    navigateTo('products');
  });

  // 7. معرض الصور في صفحة تفاصيل المنتج
  const thumbs = document.querySelectorAll('#galleryThumbs .thumb-item');
  const galleryCounter = document.getElementById('galleryCounter');
  const galleryCaption = document.getElementById('galleryCaption');
  let currentImgIdx = 0;

  function setGallerySlide(idx) {
    currentImgIdx = (idx + thumbs.length) % thumbs.length;
    thumbs.forEach((t, i) => t.classList.toggle('active', i === currentImgIdx));
    galleryCounter.textContent = `${currentImgIdx + 1} / ${thumbs.length}`;
    galleryCaption.textContent = thumbs[currentImgIdx].dataset.caption;
  }

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => setGallerySlide(Number(thumb.dataset.index)));
  });

  document.getElementById('prevImgBtn').addEventListener('click', () => setGallerySlide(currentImgIdx - 1));
  document.getElementById('nextImgBtn').addEventListener('click', () => setGallerySlide(currentImgIdx + 1));
});