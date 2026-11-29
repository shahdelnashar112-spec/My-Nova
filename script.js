const state = {
  role: "brand", // "brand" | "warehouse"
  view: "all-orders", // "all-orders" | "new-orders" | "completed-orders" | "order-details" | "warehouse-home" | "generic"
  selectedOrderId: "#LB-1052",
  selectedJourneyStage: 1,
  searchQuery: "",
  statusFilter: "الكل",
  noteText: "",
  notesByOrder: {
    "#LB-1052": [
      {
        author: "إدارة المنصة",
        time: "22 نوفمبر — 10:50 ص",
        text: "يرجى التأكد من تغليف الحقيبة جيداً قبل تسليمها للمخزن."
      }
    ]
  },
  orders: [
    {
      id: "#LB-1059",
      customer: "ملك حسن",
      drawerCustomer: "هاجر القصبي",
      phone: "01012345678",
      address: "المنصورة، حي الجامعة، شارع الجمهورية",
      products: "كوب سيراميك يدوي + سوار خير",
      itemsCount: 2,
      value: 500,
      date: "22 نوفمبر 2026",
      time: "12:30 م",
      completedDate: "18 نوفمبر 2026",
      status: "جديد",
      stage: 1,
      waitingDays: 0,
      skuList: [
        { name: "كوب سيراميك يدوي", sku: "LB-CER-012", qty: 1, price: 320 },
        { name: "سوار خير", sku: "LB-BRC-004", qty: 1, price: 320 }
      ]
    },
    {
      id: "#LB-1057",
      customer: "نور علي",
      phone: "01098765432",
      address: "القاهرة، مدينة نصر",
      products: "محفظة جلدية",
      itemsCount: 1,
      value: 650,
      date: "22 نوفمبر 2026",
      time: "12:03 م",
      completedDate: "17 نوفمبر 2026",
      status: "جديد",
      stage: 1,
      waitingDays: 0,
      skuList: [{ name: "محفظة جلدية", sku: "LB-LTH-009", qty: 1, price: 650 }]
    },
    {
      id: "#LB-1055",
      customer: "سارة محمود",
      phone: "01122334455",
      address: "الجيزة، الدقي",
      products: "شمعة عطرية",
      itemsCount: 1,
      value: 280,
      date: "22 نوفمبر 2026",
      time: "11:15 ص",
      completedDate: "17 نوفمبر 2026",
      status: "جديد",
      stage: 1,
      waitingDays: 0,
      skuList: [{ name: "شمعة عطرية", sku: "LB-CND-003", qty: 1, price: 280 }]
    },
    {
      id: "#LB-1052",
      customer: "محمد أحمد",
      phone: "01012345678",
      address: "المنصورة، حي الجامعة، شارع الجمهورية",
      products: "حقيبة قماش مطرزة + سوار خير",
      itemsCount: 2,
      value: 630,
      date: "22 نوفمبر 2026",
      time: "10:42 ص",
      completedDate: "23 نوفمبر 2026",
      status: "جديد",
      stage: 1,
      waitingDays: 0,
      skuList: [
        { name: "حقيبة قماش مطرزة", sku: "LB-BAG-001", qty: 1, price: 450 },
        { name: "سوار خير", sku: "LB-BRC-021", qty: 1, price: 180 }
      ]
    },
    {
      id: "#LB-1051",
      customer: "منى سمير",
      phone: "01234567890",
      address: "الإسكندرية، سموحة",
      products: "كوب سيراميك يدوي + صابونة طبيعية",
      itemsCount: 2,
      value: 415,
      date: "22 نوفمبر 2026",
      time: "9:15 ص",
      completedDate: "23 نوفمبر 2026",
      status: "جديد",
      stage: 1,
      waitingDays: 0,
      skuList: [
        { name: "كوب سيراميك يدوي", sku: "LB-CER-012", qty: 1, price: 295 },
        { name: "صابونة طبيعية", sku: "LB-SP-008", qty: 1, price: 120 }
      ]
    },
    {
      id: "#LB-1050",
      customer: "كريم عادل",
      phone: "01055667788",
      address: "القاهرة، المعادي",
      products: "إطار خشبي + سوار +1",
      itemsCount: 3,
      value: 515,
      date: "21 نوفمبر 2026",
      time: "6:30 م",
      completedDate: "22 نوفمبر 2026",
      status: "جديد",
      stage: 1,
      waitingDays: 0,
      skuList: [{ name: "إطار خشبي + سوار +1", sku: "LB-WD-014", qty: 3, price: 515 }]
    },
    {
      id: "#LB-1049",
      customer: "هبة مصطفى",
      phone: "01011223344",
      address: "طنطا، شارع البحر",
      products: "شمعة عطرية",
      itemsCount: 1,
      value: 280,
      date: "21 نوفمبر 2026",
      time: "1:12 م",
      completedDate: "22 نوفمبر 2026",
      status: "جديد",
      stage: 1,
      waitingDays: 0,
      skuList: [{ name: "شمعة عطرية", sku: "LB-CND-003", qty: 1, price: 280 }]
    },
    {
      id: "#LB-1048",
      customer: "نور علي",
      phone: "01098765432",
      address: "القاهرة، مدينة نصر",
      products: "شمعة عطرية",
      itemsCount: 1,
      value: 280,
      date: "21 نوفمبر 2026",
      time: "11:05 ص",
      completedDate: "22 نوفمبر 2026",
      status: "قيد التجهيز",
      stage: 2,
      waitingDays: 0,
      skuList: [{ name: "شمعة عطرية", sku: "LB-CND-003", qty: 1, price: 280 }]
    },
    {
      id: "#LB-1047",
      customer: "يوسف حسن",
      phone: "01555443322",
      address: "الشيخ زايد",
      products: "صابونة + كوب سيراميك +1",
      itemsCount: 4,
      value: 690,
      date: "20 نوفمبر 2026",
      time: "8:25 م",
      completedDate: "21 نوفمبر 2026",
      status: "جديد",
      stage: 1,
      waitingDays: 2,
      skuList: [{ name: "صابونة + كوب سيراميك +1", sku: "LB-CMB-019", qty: 4, price: 690 }]
    },
    {
      id: "#LB-1046",
      customer: "سارة إبراهيم",
      phone: "01066778899",
      address: "القاهرة الجديدة، التجمع الخامس",
      products: "محفظة جلدية",
      itemsCount: 1,
      value: 650,
      date: "20 نوفمبر 2026",
      time: "6:42 م",
      completedDate: "21 نوفمبر 2026",
      status: "جديد",
      stage: 1,
      waitingDays: 2,
      skuList: [{ name: "محفظة جلدية", sku: "LB-LTH-009", qty: 1, price: 650 }]
    },
    {
      id: "#LB-1045",
      customer: "أحمد فتحي",
      phone: "01199887766",
      address: "المنصورة",
      products: "وشاح صوف + محفظة جلدية",
      itemsCount: 2,
      value: 1170,
      date: "19 نوفمبر 2026",
      time: "8:59 م",
      completedDate: "20 نوفمبر 2026",
      status: "جديد",
      stage: 1,
      waitingDays: 3,
      skuList: [{ name: "وشاح صوف + محفظة جلدية", sku: "LB-SCF-007", qty: 2, price: 1170 }]
    },
    {
      id: "#LB-1044",
      customer: "ياسمين خالد",
      phone: "01288776655",
      address: "الجيزة، الهرم",
      products: "حقيبة قماش + محفظة جلدية +1",
      itemsCount: 4,
      value: 1660,
      date: "19 نوفمبر 2026",
      time: "6:16 م",
      completedDate: "20 نوفمبر 2026",
      status: "جديد",
      stage: 1,
      waitingDays: 3,
      skuList: [{ name: "حقيبة قماش + محفظة جلدية +1", sku: "LB-BAG-011", qty: 4, price: 1660 }]
    },
    {
      id: "#LB-1043",
      customer: "عمر سعيد",
      phone: "01044332211",
      address: "الإسكندرية، سيدي جابر",
      products: "كوب سيراميك",
      itemsCount: 1,
      value: 320,
      date: "18 نوفمبر 2026",
      time: "8:37 م",
      completedDate: "19 نوفمبر 2026",
      status: "جديد",
      stage: 1,
      waitingDays: 4,
      skuList: [{ name: "كوب سيراميك", sku: "LB-CER-012", qty: 1, price: 320 }]
    }
  ],
  completedOrders: [
    { id: "#LB-1028", customer: "أحمد علي", products: "كوب سيراميك يدوي", itemsCount: 1, value: 320, orderDate: "18 نوفمبر 2026", doneDate: "19 نوفمبر 2026", status: "مكتمل" },
    { id: "#LB-1019", customer: "سارة محمود", products: "حقيبة قماش مطرزة + سوار خير", itemsCount: 2, value: 630, orderDate: "17 نوفمبر 2026", doneDate: "18 نوفمبر 2026", status: "مكتمل" },
    { id: "#LB-1014", customer: "نور علي", products: "محفظة جلدية", itemsCount: 1, value: 650, orderDate: "16 نوفمبر 2026", doneDate: "17 نوفمبر 2026", status: "مكتمل" },
    { id: "#LB-1008", customer: "محمد حسن", products: "شمعة عطرية + سوار خير", itemsCount: 2, value: 460, orderDate: "14 نوفمبر 2026", doneDate: "15 نوفمبر 2026", status: "مكتمل" },
    { id: "#LB-1006", customer: "عمر سعيد", products: "سوار خير", itemsCount: 1, value: 180, orderDate: "13 نوفمبر 2026", doneDate: "14 نوفمبر 2026", status: "مكتمل" },
    { id: "#LB-1005", customer: "لمياء شريف", products: "محفظة جلدية + سوار خير + إطار صور خشبي", itemsCount: 3, value: 1070, orderDate: "12 نوفمبر 2026", doneDate: "13 نوفمبر 2026", status: "مكتمل" },
    { id: "#LB-1003", customer: "كريم عادل", products: "حقيبة قماش مطرزة + صابونة طبيعية + إطار صور خشبي", itemsCount: 3, value: 785, orderDate: "11 نوفمبر 2026", doneDate: "12 نوفمبر 2026", status: "مكتمل" },
    { id: "#LB-1001", customer: "حسام أنس", products: "صابونة طبيعية + كوب سيراميك يدوي", itemsCount: 2, value: 415, orderDate: "9 نوفمبر 2026", doneDate: "11 نوفمبر 2026", status: "مكتمل" },
    { id: "#LB-1002", customer: "دنيا محمود", products: "سوار خير + صابونة طبيعية", itemsCount: 2, value: 275, orderDate: "10 نوفمبر 2026", doneDate: "11 نوفمبر 2026", status: "مكتمل" },
    { id: "#LB-998", customer: "هبة مصطفى", products: "صابونة طبيعية", itemsCount: 1, value: 95, orderDate: "8 نوفمبر 2026", doneDate: "9 نوفمبر 2026", status: "مكتمل" }
  ]
};

function showToast(msg) {
  const el = document.getElementById("toastBox");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
}

function switchRole(role) {
  state.role = role;
  document.getElementById("btnBrandRole").classList.toggle("active", role === "brand");
  document.getElementById("btnWarehouseRole").classList.toggle("active", role === "warehouse");
  document.getElementById("brandNav").classList.toggle("hidden", role !== "brand");
  document.getElementById("warehouseNav").classList.toggle("hidden", role !== "warehouse");

  if (role === "brand") {
    document.getElementById("roleBadgeText").textContent = "لوحة العلامة التجارية";
    document.getElementById("footerTitle").textContent = "لمسة";
    document.getElementById("footerSub").textContent = "علامة معتمدة ✓";
    document.getElementById("topUserName").textContent = "لمسة";
    document.getElementById("topUserRole").textContent = "سارة محمود";
    navigateTo("all-orders");
  } else {
    document.getElementById("roleBadgeText").textContent = "مسؤول المخزن";
    document.getElementById("footerTitle").textContent = "مسؤول المخزن";
    document.getElementById("footerSub").textContent = "مخزن القاهرة الرئيسي";
    document.getElementById("topUserName").textContent = "مسؤول المخزن";
    document.getElementById("topUserRole").textContent = "إدارة المخزن";
    navigateTo("warehouse-home");
  }
}

function navigateTo(view, orderId = null) {
  state.view = view;
  if (orderId) state.selectedOrderId = orderId;

  document.querySelectorAll(".nav-item, .sub-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });

  const titles = {
    "all-orders": "الطلبات",
    "new-orders": "الطلبات الجديدة",
    "completed-orders": "الطلبات المكتملة",
    "order-details": "تفاصيل الطلب",
    "warehouse-home": "مرحباً، مسؤول المخزن",
    "in-progress": "الطلبات قيد التنفيذ",
    home: "الرئيسية",
    products: "المنتجات",
    inventory: "المخزون",
    sales: "المبيعات",
    reports: "التقارير",
    notifications: "الإشعارات",
    settings: "إعدادات العلامة التجارية"
  };

  document.getElementById("topbarTitle").textContent = titles[view] || "سوق العلامات";
  render();
}

function handleGlobalSearch(val) {
  state.searchQuery = val.trim();
  if (state.role === "brand" && state.view !== "all-orders" && state.view !== "new-orders" && state.view !== "completed-orders") {
    state.view = "all-orders";
  }
  render();
}

function render() {
  const container = document.getElementById("contentArea");
  if (state.role === "warehouse" || state.view === "warehouse-home") {
    container.innerHTML = renderWarehouseDashboard();
    return;
  }

  if (state.view === "new-orders") {
    container.innerHTML = renderNewOrdersView();
  } else if (state.view === "completed-orders") {
    container.innerHTML = renderCompletedOrdersView();
  } else if (state.view === "order-details") {
    container.innerHTML = renderOrderDetailsView();
  } else {
    container.innerHTML = renderAllOrdersView();
  }
}

function renderAllOrdersView() {
  const q = state.searchQuery.toLowerCase();
  const filtered = state.orders.filter((o) => {
    const matchSearch = !q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q) || o.products.toLowerCase().includes(q);
    const matchStatus = state.statusFilter === "الكل" || o.status === state.statusFilter;
    return matchSearch && matchStatus;
  });

  const stages = [
    { num: 1, name: "طلب جديد", count: 12 },
    { num: 2, name: "قيد التجهيز", count: 8 },
    { num: 3, name: "جاهز للتسليم للمخزن", count: 6 },
    { num: 4, name: "تم استلامه بالمخزن", count: 15 },
    { num: 5, name: "قيد التوصيل", count: 9 },
    { num: 6, name: "مكتمل", count: 42 }
  ];

  return `
    <div class="page-header-row">
      <div>
        <div class="breadcrumb">لمسة / الطلبات</div>
        <h2 class="section-heading">الطلبات</h2>
        <p class="section-desc">تابع طلبات منتجات علامتك التجارية وحالة تجهيزها.</p>
      </div>
      <div class="header-actions">
        <button class="btn" onclick="showToast('تم تصدير ملف الطلبات بنجاح')">⬇ تصدير الطلبات</button>
      </div>
    </div>

    <div class="stats-grid-5">
      <div class="stat-card highlight-gold" onclick="navigateTo('new-orders')">
        <div class="stat-top"><span>طلبات جديدة</span><span>📋</span></div>
        <div class="stat-value">12</div>
      </div>
      <div class="stat-card" onclick="state.statusFilter='قيد التجهيز'; render();">
        <div class="stat-top"><span>قيد التجهيز</span><span>⏱</span></div>
        <div class="stat-value">8</div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>جاهزة للتسليم للمخزن</span><span>📦</span></div>
        <div class="stat-value">6</div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>لدى المخزن</span><span>🏭</span></div>
        <div class="stat-value">15</div>
      </div>
      <div class="stat-card" onclick="navigateTo('completed-orders')">
        <div class="stat-top"><span>مكتملة</span><span>✓</span></div>
        <div class="stat-value">42</div>
      </div>
    </div>

    <div class="alert-banner">
      <span>⚠</span>
      <span>15 طلباً يحتاج إلى متابعة — طلبات جديدة أو قيد التجهيز مر عليها يومان أو أكثر.</span>
    </div>

    <div style="margin-bottom: 12px;">
      <button class="btn" onclick="navigateTo('new-orders')">عرض الطلبات الجديدة</button>
    </div>

    <div class="mini-chips-row">
      <span class="mini-chip">ملغي: 3</span>
      <span class="mini-chip">مرتجع: 2</span>
    </div>

    <div class="journey-card">
      <div class="journey-header">
        <div>
          <h3 class="panel-title" style="margin-bottom:2px;">رحلة الطلب</h3>
          <p class="section-desc">تجهز أنت الطلب وتسلمه للمخزن، ثم يتولى المخزن والتوصيل بقية المراحل.</p>
        </div>
      </div>

      <div class="journey-groups">
        <div class="group-pill group-brand">✓ مسؤوليتك (1 - 3)</div>
        <div class="group-pill group-warehouse">⟳ يتم تنفيذها بواسطة المخزن والمنصة (4 - 6)</div>
      </div>

      <div class="steps-row">
        ${stages.map((st) => `
          <div class="step-node ${state.selectedJourneyStage === st.num ? "active" : ""}" onclick="state.selectedJourneyStage=${st.num}; render();">
            <div class="step-circle">${st.num}</div>
            <div class="step-title">${st.name}</div>
            <div class="step-count">${st.count}</div>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="filters-bar">
      <input class="filter-input" type="text" placeholder="ابحث برقم الطلب أو اسم العميل..." value="${state.searchQuery}" oninput="state.searchQuery=this.value; render();" />
      <select class="filter-select" onchange="state.statusFilter=this.value; render();">
        <option value="الكل" ${state.statusFilter === "الكل" ? "selected" : ""}>الكل</option>
        <option value="جديد" ${state.statusFilter === "جديد" ? "selected" : ""}>جديد</option>
        <option value="قيد التجهيز" ${state.statusFilter === "قيد التجهيز" ? "selected" : ""}>قيد التجهيز</option>
      </select>
      <select class="filter-select">
        <option>كل التواريخ</option>
        <option>اليوم</option>
        <option>آخر 7 أيام</option>
      </select>
      <select class="filter-select">
        <option>ترتيب حسب الأحدث</option>
        <option>الأعلى قيمة</option>
      </select>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>رقم الطلب</th>
            <th>العميل</th>
            <th>المنتجات</th>
            <th>عدد المنتجات</th>
            <th>قيمة منتجات علامتي بدون الطلبات الأخرى</th>
            <th>تاريخ الطلب</th>
            <th>الحالة</th>
            <th>الإجراء</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.map((o) => `
            <tr>
              <td><span class="order-id">${o.id}</span></td>
              <td>${o.customer}</td>
              <td>${o.products}</td>
              <td>${o.itemsCount}</td>
              <td><strong>${o.value.toLocaleString("en-US")} ج.م</strong></td>
              <td>
                <div>${o.date}</div>
                <small style="color:var(--text-muted)">${o.time}</small>
              </td>
              <td>
                <span class="status-badge ${o.status === "جديد" ? "badge-new" : "badge-prep"}">
                  ${o.status === "جديد" ? "+ جديد" : "⏱ قيد التجهيز"}
                </span>
                ${o.waitingDays >= 2 ? `<span class="sub-warning">⚠ بانتظارك منذ ${o.waitingDays === 2 ? "يومين" : o.waitingDays + " أيام"}</span>` : ""}
              </td>
              <td>
                <button class="btn" style="padding:5px 10px; font-size:12px;" onclick="navigateTo('order-details', '${o.id}')" title="عرض التفاصيل">⋮ تفاصيل</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="pagination-bar">
        <div>عرض 1–10 من 97 طلب</div>
        <div class="page-btns">
          <button class="page-btn active">1</button>
          <button class="page-btn" onclick="showToast('الانتقال إلى الصفحة 2')">2</button>
          <button class="page-btn" onclick="showToast('الانتقال إلى الصفحة التالية')">›</button>
        </div>
      </div>
    </div>
  `;
}

function renderNewOrdersView() {
  const newList = state.orders.filter((o) => o.status === "جديد").slice(0, 5);
  return `
    <div class="page-header-row">
      <div>
        <div class="breadcrumb">الرئيسية / الطلبات / الجديدة</div>
        <h2 class="section-heading">الطلبات الجديدة</h2>
        <p class="section-desc">الطلبات الجديدة التي تحتوي على منتجات من علامتك التجارية وتحتاج إلى التجهيز.</p>
      </div>
      <div class="header-actions">
        <button class="btn" onclick="navigateTo('all-orders')">→ العودة إلى كل الطلبات</button>
      </div>
    </div>

    <div class="stats-grid-4">
      <div class="stat-card highlight-gold">
        <div class="stat-top"><span>طلبات جديدة</span><span>📋</span></div>
        <div class="stat-value">12</div>
        <div class="stat-sub">طلبات تحتاج إلى إجراء</div>
      </div>
      <div class="stat-card" style="grid-column: span 3; display:flex; align-items:center;">
        <div class="alert-banner" style="margin:0; width:100%;">
          <span>ℹ</span>
          <span>دورك: جديد ← قيد التجهيز ← جاهز للتسليم للمخزن. بعد بدء التجهيز ينتقل الطلب إلى «قيد التنفيذ»، ويحدث المخزن مراحل الاستلام والتوصيل تلقائياً.</span>
        </div>
      </div>
    </div>

    <div class="filters-bar">
      <input class="filter-input" type="text" placeholder="ابحث برقم الطلب أو اسم العميل..." />
      <select class="filter-select"><option>كل التواريخ</option></select>
      <select class="filter-select"><option>ترتيب حسب الأحدث</option></select>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>رقم الطلب</th>
            <th>العميل</th>
            <th>منتجات علامتي</th>
            <th>عدد المنتجات</th>
            <th>قيمة منتجات علامتي بدون الطلبات الأخرى</th>
            <th>تاريخ الطلب</th>
            <th>وقت الطلب</th>
            <th>الحالة</th>
            <th>الإجراء</th>
          </tr>
        </thead>
        <tbody>
          ${newList.map((o) => `
            <tr>
              <td><span class="order-id">${o.id}</span></td>
              <td>${o.customer}</td>
              <td>${o.products}</td>
              <td>${o.itemsCount}</td>
              <td><strong>${o.value} ج.م</strong></td>
              <td>${o.date}</td>
              <td>${o.time}</td>
              <td><span class="status-badge badge-new">+ جديد</span></td>
              <td>
                <button class="btn" style="padding:5px 12px; font-size:12px;" onclick="openOrderDrawer('${o.id}', 'new')">عرض الطلب</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="pagination-bar">
        <div>عرض 1–5 من 12 طلب</div>
        <div class="page-btns">
          <button class="page-btn">السابق</button>
          <button class="page-btn active">1</button>
          <button class="page-btn">2</button>
          <button class="page-btn">3</button>
          <button class="page-btn">التالي</button>
        </div>
      </div>
    </div>

    ${renderPreviewSwitcher("قائمة الطلبات")}
  `;
}

function renderCompletedOrdersView() {
  return `
    <div class="page-header-row">
      <div>
        <div class="breadcrumb">الرئيسية / الطلبات / المكتملة</div>
        <h2 class="section-heading">الطلبات المكتملة</h2>
        <p class="section-desc">استعرض الطلبات التي تم تسليمها وإكمالها بنجاح والتي تحتوي على منتجات من علامتك التجارية.</p>
      </div>
      <div class="header-actions">
        <button class="btn" onclick="navigateTo('all-orders')">→ العودة إلى كل الطلبات</button>
      </div>
    </div>

    <div class="stats-grid-4">
      <div class="stat-card">
        <div class="stat-top"><span>الطلبات المكتملة</span><span>✓</span></div>
        <div class="stat-value">42</div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>قيمة المبيعات</span><span>💰</span></div>
        <div class="stat-value">18,750 <small style="font-size:13px">ج.م</small></div>
        <div class="stat-sub">قيمة مبيعات علامتك التجارية</div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>متوسط قيمة الطلب</span><span>📊</span></div>
        <div class="stat-value">446 <small style="font-size:13px">ج.م</small></div>
        <div class="stat-sub">متوسط قيمة منتجات العلامة في الطلب</div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>مكتملة هذا الشهر</span><span>📅</span></div>
        <div class="stat-value">18</div>
      </div>
    </div>

    <div class="filters-bar">
      <input class="filter-input" type="text" placeholder="ابحث برقم الطلب أو اسم العميل..." />
      <select class="filter-select"><option>التاريخ: كل التواريخ</option></select>
      <select class="filter-select"><option>ترتيب حسب الأحدث</option></select>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>رقم الطلب</th>
            <th>العميل</th>
            <th>منتجات علامتي</th>
            <th>عدد المنتجات</th>
            <th>قيمة منتجات علامتي بدون الطلبات الأخرى</th>
            <th>تاريخ الطلب</th>
            <th>تاريخ الإكمال</th>
            <th>الحالة</th>
            <th>الإجراء</th>
          </tr>
        </thead>
        <tbody>
          ${state.completedOrders.map((o) => `
            <tr>
              <td><span class="order-id">${o.id}</span></td>
              <td>${o.customer}</td>
              <td>${o.products}</td>
              <td>${o.itemsCount}</td>
              <td><strong>${o.value.toLocaleString("en-US")} ج.م</strong></td>
              <td>${o.orderDate}</td>
              <td>${o.doneDate}</td>
              <td><span class="status-badge badge-done">✓ مكتمل</span></td>
              <td>
                <button class="btn" style="padding:5px 12px; font-size:12px;" onclick="openOrderDrawer('${o.id}', 'completed')">عرض الطلب</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="pagination-bar">
        <div>عرض 1–10 من 42 طلب</div>
        <div class="page-btns">
          <button class="page-btn">السابق</button>
          <button class="page-btn active">1</button>
          <button class="page-btn">2</button>
          <button class="page-btn">3</button>
          <button class="page-btn">4</button>
          <button class="page-btn">5</button>
          <button class="page-btn">التالي</button>
        </div>
      </div>
    </div>

    ${renderPreviewSwitcher("قائمة الطلبات")}
  `;
}

function renderOrderDetailsView() {
  const order = state.orders.find((o) => o.id === state.selectedOrderId) || state.orders[3];
  const notes = state.notesByOrder[order.id] || [];

  const stageNames = [
    "طلب جديد",
    "قيد التجهيز",
    "جاهز للتسليم للمخزن",
    "تم استلامه بالمخزن",
    "قيد التوصيل",
    "مكتمل"
  ];

  return `
    <div class="page-header-row">
      <div>
        <div class="breadcrumb">الرئيسية / الطلبات / تفاصيل الطلب</div>
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <h2 class="section-heading">تفاصيل الطلب ${order.id}</h2>
          <span class="status-badge ${order.status === "جديد" ? "badge-new" : "badge-prep"}">
            ${order.status === "جديد" ? "+ جديد" : "⏱ " + order.status}
          </span>
        </div>
        <p class="section-desc">تاريخ الطلب: ${order.date} — ${order.time}</p>
      </div>
      <div class="header-actions">
        <button class="btn" onclick="navigateTo('all-orders')">→ العودة للطلبات</button>
        <button class="btn btn-primary" onclick="advanceOrderStage('${order.id}')">⟳ تحديث الحالة</button>
      </div>
    </div>

    <div class="details-grid">
      <!-- العمود الأيمن: بيانات العميل وسجل الطلب -->
      <div class="side-stack">
        <div class="panel-card">
          <h3 class="panel-title">بيانات العميل</h3>
          <div style="margin-bottom:10px;">
            <small style="color:var(--text-muted)">اسم العميل</small>
            <div style="font-weight:700">${order.customer}</div>
          </div>
          <div style="margin-bottom:10px;">
            <small style="color:var(--text-muted)">رقم الهاتف</small>
            <div style="font-weight:700; direction:ltr; text-align:right;">${order.phone}</div>
          </div>
          <div style="margin-bottom:10px;">
            <small style="color:var(--text-muted)">عنوان التوصيل</small>
            <div style="font-weight:600">${order.address}</div>
          </div>
          <small style="color:var(--text-muted)">تُعرض هذه البيانات لغرض تجهيز الطلب فقط</small>
        </div>

        <div class="panel-card">
          <h3 class="panel-title">سجل الطلب</h3>
          <div class="timeline-list">
            <div class="timeline-item">
              <span class="tl-dot done">1</span>
              <div>
                <strong>طلب جديد</strong><br />
                <span style="color:var(--text-muted)">تم استلام الطلب من العميل — ${order.date} ${order.time}</span>
              </div>
            </div>
            <div class="timeline-item">
              <span class="tl-dot ${order.stage >= 2 ? "done" : ""}">2</span>
              <div>
                <strong>بدء تجهيز الطلب</strong><br />
                <span style="color:var(--text-muted)">${order.stage >= 2 ? "تم البدء بالتجهيز" : "لم يتم بعد"}</span>
              </div>
            </div>
            <div class="timeline-item">
              <span class="tl-dot ${order.stage >= 3 ? "done" : ""}">3</span>
              <div>
                <strong>المنتجات جاهزة للتسليم للمخزن</strong><br />
                <span style="color:var(--text-muted)">${order.stage >= 3 ? "جاهزة للتسليم" : "لم يتم بعد"}</span>
              </div>
            </div>
            <div class="timeline-item">
              <span class="tl-dot ${order.stage >= 4 ? "done" : ""}">4</span>
              <div>
                <strong>تم استلامه بالمخزن</strong><br />
                <span style="color:var(--text-muted)">يحدثها المخزن تلقائياً</span>
              </div>
            </div>
            <div class="timeline-item">
              <span class="tl-dot ${order.stage >= 5 ? "done" : ""}">5</span>
              <div>
                <strong>قيد التوصيل</strong><br />
                <span style="color:var(--text-muted)">يحدثها المخزن تلقائياً</span>
              </div>
            </div>
            <div class="timeline-item">
              <span class="tl-dot ${order.stage >= 6 ? "done" : ""}">6</span>
              <div>
                <strong>مكتمل</strong><br />
                <span style="color:var(--text-muted)">يحدثها المخزن تلقائياً</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- العمود الأيسر: ملخص الطلب، المنتجات، التجهيز، والملاحظات -->
      <div class="side-stack">
        <div class="panel-card">
          <h3 class="panel-title">ملخص الطلب</h3>
          <div class="summary-row-4">
            <div>
              <small style="color:var(--text-muted)">رقم الطلب</small>
              <div style="font-weight:800">${order.id}</div>
            </div>
            <div>
              <small style="color:var(--text-muted)">تاريخ الطلب</small>
              <div style="font-weight:700">${order.date} — ${order.time}</div>
            </div>
            <div>
              <small style="color:var(--text-muted)">حالة طلب العلامة</small>
              <div><span class="status-badge ${order.status === "جديد" ? "badge-new" : "badge-prep"}">${order.status === "جديد" ? "+ جديد" : order.status}</span></div>
            </div>
            <div>
              <small style="color:var(--text-muted)">قيمة منتجات علامتي</small>
              <div style="font-weight:800; font-size:16px;">${order.value} ج.م</div>
            </div>
          </div>

          <div class="info-box-gold">
            ℹ القيمة المعروضة تخص منتجات علامتك التجارية فقط. قد يحتوي الطلب على منتجات من علامات أخرى لا تظهر هنا. ويتولى المخزن تجميع الطلب الكامل.
          </div>

          <div class="info-box-gold" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <strong>الطلب جديد ولم يبدأ التجهيز بعد.</strong><br />
              <small>ابدأ بتجهيز منتجات علامتك لتسليمها إلى المخزن.</small>
            </div>
            <button class="btn btn-primary" onclick="startPreparingOrder('${order.id}')">▶ بدء تجهيز الطلب</button>
          </div>
        </div>

        <div class="panel-card">
          <h3 class="panel-title">منتجات علامتي في هذا الطلب</h3>
          <table>
            <thead>
              <tr>
                <th>المنتج</th>
                <th>SKU</th>
                <th>الكمية</th>
                <th>سعر الوحدة</th>
                <th>الإجمالي</th>
              </tr>
            </thead>
            <tbody>
              ${order.skuList.map((item) => `
                <tr>
                  <td><strong>${item.name}</strong></td>
                  <td><span class="status-badge" style="background:#f3f4f6; color:#374151;">${item.sku}</span></td>
                  <td>${item.qty}</td>
                  <td>${item.price} ج.م</td>
                  <td><strong>${item.qty * item.price} ج.م</strong></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          <div style="display:flex; justify-content:space-between; padding-top:14px; margin-top:10px; border-top:1px solid var(--border-color); font-weight:800;">
            <span>إجمالي منتجات علامتي</span>
            <span>${order.value} ج.م</span>
          </div>
        </div>

        <div class="panel-card">
          <h3 class="panel-title">حالة تجهيز منتجات العلامة</h3>
          <p class="section-desc" style="margin-bottom:14px;">تتحكم أنت في أول ثلاث مراحل فقط، ثم يتولى المخزن والتوصيل بقية المراحل.</p>

          <div class="journey-groups">
            <div class="group-pill group-brand">✓ مسؤوليتك</div>
            <div class="group-pill group-warehouse">⟳ يتم تنفيذها بواسطة المخزن</div>
          </div>

          <div class="steps-row">
            ${stageNames.map((label, idx) => {
              const num = idx + 1;
              const isCurrent = order.stage === num;
              return `
                <div class="step-node ${isCurrent ? "active" : ""}" onclick="setOrderStage('${order.id}', ${num})">
                  <div class="step-circle">${num}</div>
                  <div class="step-title">${label}</div>
                  ${num === 2 ? `<div class="sub-warning">اضغط للتحديث</div>` : ""}
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <div class="panel-card">
          <h3 class="panel-title">ملاحظات الطلب</h3>
          ${notes.map((n) => `
            <div class="note-item">
              <div style="display:flex; justify-content:space-between; font-size:11.5px; color:var(--text-secondary); margin-bottom:4px;">
                <strong>${n.author}</strong>
                <span>${n.time}</span>
              </div>
              <div>${n.text}</div>
            </div>
          `).join("")}

          <div style="margin-top:12px;">
            <label style="display:block; font-size:12.5px; font-weight:700; margin-bottom:6px;">إضافة ملاحظة</label>
            <textarea class="note-textarea" id="newNoteInput" maxlength="300" placeholder="أضف ملاحظة..." oninput="document.getElementById('noteCounter').textContent = this.value.length + '/300'">${state.noteText}</textarea>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
              <button class="btn" onclick="addOrderNote('${order.id}')">+ إضافة ملاحظة</button>
              <span id="noteCounter" style="font-size:12px; color:var(--text-muted);">0/300</span>
            </div>
          </div>
        </div>

        ${renderPreviewSwitcher(stageNames[order.stage - 1])}
      </div>
    </div>
  `;
}

function renderPreviewSwitcher(activeLabel) {
  const labels = [
    "جديد",
    "قيد التجهيز",
    "جاهز للتسليم للمخزن",
    "تم استلامه بالمخزن",
    "قيد التوصيل",
    "مكتمل",
    "ملغي",
    "مرتجع"
  ];

  return `
    <div class="preview-switcher-bar">
      <strong style="color:var(--text-secondary);">معاينة حالات الطلب (للاختبار فقط):</strong>
      ${labels.map((lbl) => `
        <button class="preview-pill ${activeLabel === lbl ? "active" : ""}" onclick="showToast('معاينة حالة: ${lbl}')">${lbl}</button>
      `).join("")}
    </div>
  `;
}

function renderWarehouseDashboard() {
  return `
    <div class="page-header-row">
      <div>
        <h2 class="section-heading">مرحباً، مسؤول المخزن 👋</h2>
        <p class="section-desc">إليك ملخص عمليات المخزن اليوم</p>
      </div>
      <div>
        <span class="status-badge" style="background:#fff; border:1px solid var(--border-color); padding:6px 14px;">22 نوفمبر 2026</span>
      </div>
    </div>

    <div class="stats-grid-4">
      <div class="stat-card">
        <div class="stat-top"><span>الشحنات الواردة</span><span>📦</span></div>
        <div class="stat-value">18 <small style="font-size:12px; color:var(--text-muted)">اليوم</small></div>
        <div style="margin-top:10px;"><button class="btn" style="padding:4px 10px; font-size:11.5px;" onclick="showToast('عرض الشحنات الواردة')">عرض الشحنات</button></div>
      </div>

      <div class="stat-card">
        <div class="stat-top"><span>تحتاج إلى مراجعة</span><span>⚠</span></div>
        <div class="stat-value">6 <small style="font-size:12px; color:var(--text-muted)">شحنات</small></div>
        <div style="margin-top:10px;"><button class="btn" style="padding:4px 10px; font-size:11.5px;" onclick="showToast('مراجعة الشحنات الـ 6')">مراجعة الآن</button></div>
      </div>

      <div class="stat-card">
        <div class="stat-top"><span>جاهزة للتجميع</span><span>🧺</span></div>
        <div class="stat-value">14 <small style="font-size:12px; color:var(--text-muted)">طلب</small></div>
        <div style="margin-top:10px;"><button class="btn" style="padding:4px 10px; font-size:11.5px;" onclick="showToast('عرض الطلبات الجاهزة للتجميع')">عرض الطلبات</button></div>
      </div>

      <div class="stat-card">
        <div class="stat-top"><span>جاهزة للشحن</span><span>🚚</span></div>
        <div class="stat-value">9 <small style="font-size:12px; color:var(--text-muted)">طلب</small></div>
        <div style="margin-top:10px;"><button class="btn" style="padding:4px 10px; font-size:11.5px;" onclick="showToast('عرض الشحنات الجاهزة للشحن')">عرض الشحنات</button></div>
      </div>
    </div>

    <div class="warehouse-grid-2">
      <div class="panel-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <h3 class="panel-title" style="margin:0;">يحتاج إلى انتباه</h3>
          <span class="status-badge" style="background:var(--danger-bg); color:var(--danger-text);">3 •</span>
        </div>

        <div class="attention-card att-red">
          <span>الشحنة #SH-1048 تحتوي على كمية غير مطابقة</span>
          <button class="btn" style="padding:4px 10px; font-size:11.5px;" onclick="showToast('فتح مراجعة الشحنة #SH-1048')">مراجعة</button>
        </div>

        <div class="attention-card att-yellow">
          <span>الطلب #1024 ينقصه منتج واحد لإتمام التجميع</span>
          <button class="btn" style="padding:4px 10px; font-size:11.5px;" onclick="showToast('عرض تفاصيل الطلب #1024')">عرض الطلب</button>
        </div>

        <div class="attention-card att-blue">
          <span>الطلب #1018 جاهز للشحن وينتظر المندوب</span>
          <button class="btn" style="padding:4px 10px; font-size:11.5px;" onclick="showToast('عرض تفاصيل الطلب #1018')">عرض التفاصيل</button>
        </div>
      </div>

      <div class="panel-card">
        <h3 class="panel-title">عمليات اليوم</h3>

        <div class="progress-row">
          <div class="progress-meta"><span>الشحنات الواردة</span><span>18</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:85%"></div></div>
          <button class="btn" style="border:none; background:none; padding:2px 0; font-size:11.5px; color:var(--info-text);" onclick="showToast('عرض قائمة الشحنات الواردة')">عرض القائمة</button>
        </div>

        <div class="progress-row">
          <div class="progress-meta"><span>بانتظار التحقق</span><span>6</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:45%"></div></div>
          <button class="btn" style="border:none; background:none; padding:2px 0; font-size:11.5px; color:var(--info-text);" onclick="showToast('عرض قائمة بانتظار التحقق')">عرض القائمة</button>
        </div>

        <div class="progress-row">
          <div class="progress-meta"><span>جاهزة للتجميع</span><span>14</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:70%"></div></div>
          <button class="btn" style="border:none; background:none; padding:2px 0; font-size:11.5px; color:var(--info-text);" onclick="showToast('عرض قائمة جاهزة للتجميع')">عرض القائمة</button>
        </div>

        <div class="progress-row" style="margin-bottom:0;">
          <div class="progress-meta"><span>جاهزة للشحن</span><span>9</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:55%"></div></div>
          <button class="btn" style="border:none; background:none; padding:2px 0; font-size:11.5px; color:var(--info-text);" onclick="showToast('عرض قائمة جاهزة للشحن')">عرض القائمة</button>
        </div>
      </div>
    </div>

    <div class="panel-card" style="margin-bottom:18px;">
      <h3 class="panel-title">حالة الطلبات</h3>
      <small style="color:var(--text-muted)">إجمالي الطلبات النشطة اليوم</small>
    </div>

    <div class="warehouse-grid-2" style="margin-bottom:0;">
      <div class="panel-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <h3 class="panel-title" style="margin:0;">آخر النشاطات</h3>
        </div>
        <ul style="list-style:none; display:flex; flex-direction:column; gap:10px; font-size:12.5px;">
          <li>• تم استلام الشحنة #SH-1047 — <small style="color:var(--text-muted)">منذ 5 دقائق</small></li>
          <li>• تم التحقق من الطلب #1023 — <small style="color:var(--text-muted)">منذ 12 دقيقة</small></li>
          <li>• تم تجميع الطلب #1019 — <small style="color:var(--text-muted)">منذ 20 دقيقة</small></li>
          <li>• تم تسليم الشحنة #SH-1039 للمندوب — <small style="color:var(--text-muted)">منذ 35 دقيقة</small></li>
        </ul>
      </div>

      <div class="panel-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <h3 class="panel-title" style="margin:0;">آخر الطلبات</h3>
          <button class="btn" style="border:none; background:none; font-size:12px; color:var(--info-text);" onclick="showToast('عرض كل طلبات المخزن')">عرض كل الطلبات</button>
        </div>
        <table>
          <thead>
            <tr>
              <th>رقم الطلب</th>
              <th>العميل</th>
              <th>عدد المنتجات</th>
              <th>العلامات التجارية</th>
              <th>حالة الطلب</th>
              <th>آخر تحديث</th>
              <th>الإجراء</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="order-id">#1025</span></td>
              <td>ليلى حسن</td>
              <td>3</td>
              <td>لمسة، أثر</td>
              <td><span class="status-badge badge-prep">قيد التجميع</span></td>
              <td>منذ 8 دقائق</td>
              <td><button class="btn" style="padding:4px 8px; font-size:11.5px;">عرض</button></td>
            </tr>
            <tr>
              <td><span class="order-id">#1024</span></td>
              <td>كريم محمود</td>
              <td>2</td>
              <td>لمسة</td>
              <td><span class="status-badge badge-new">بانتظار منتج</span></td>
              <td>منذ 18 دقيقة</td>
              <td><button class="btn" style="padding:4px 8px; font-size:11.5px;">عرض</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function openOrderDrawer(orderId, mode) {
  const drawer = document.getElementById("orderDrawer");
  const backdrop = document.getElementById("drawerBackdrop");

  if (mode === "new") {
    const order = state.orders.find((o) => o.id === orderId) || state.orders[0];
    drawer.innerHTML = `
      <div>
        <div class="drawer-header">
          <div style="display:flex; align-items:center; gap:8px;">
            <h3 style="font-size:16px; font-weight:800;">طلب ${order.id}</h3>
            <span class="status-badge badge-new">+ جديد</span>
          </div>
          <button class="btn" onclick="closeDrawer()">✕</button>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:16px; font-size:13px;">
          <div><small style="color:var(--text-muted)">رقم الطلب</small><div style="font-weight:800">${order.id}</div></div>
          <div><small style="color:var(--text-muted)">الحالة</small><div><span class="status-badge badge-new">+ جديد</span></div></div>
          <div><small style="color:var(--text-muted)">العميل</small><div style="font-weight:700">${order.drawerCustomer || order.customer}</div></div>
          <div><small style="color:var(--text-muted)">تاريخ الطلب</small><div style="font-weight:700">${order.date} — ${order.time}</div></div>
        </div>

        <h4 style="font-size:13.5px; font-weight:800; margin-bottom:8px;">منتجات علامتي</h4>
        <div class="drawer-product-card">
          <div><strong>كوب سيراميك يدوي</strong><div style="font-size:12px; color:var(--text-muted)">الكمية: 1</div></div>
          <strong>320 ج.م</strong>
        </div>
        <div class="drawer-product-card">
          <div><strong>سوار خرز</strong><div style="font-size:12px; color:var(--text-muted)">الكمية: 1</div></div>
          <strong>320 ج.م</strong>
        </div>

        <div class="drawer-total-gold">
          <span>قيمة منتجات علامتي</span>
          <span>300 ج.م</span>
        </div>
        <p style="font-size:11.5px; color:var(--text-muted)">قد يحتوي الطلب على منتجات من علامات أخرى لا تظهر هنا.</p>
      </div>

      <div class="drawer-footer">
        <button class="btn" onclick="closeDrawer(); navigateTo('order-details', '${order.id}')">عرض تفاصيل الطلب</button>
        <button class="btn btn-primary" onclick="startPreparingOrder('${order.id}'); closeDrawer();">بدء تجهيز الطلب</button>
      </div>
    `;
  } else {
    const order = state.completedOrders.find((o) => o.id === orderId) || state.completedOrders[0];
    drawer.innerHTML = `
      <div>
        <div class="drawer-header">
          <div style="display:flex; align-items:center; gap:8px;">
            <h3 style="font-size:16px; font-weight:800;">طلب ${order.id}</h3>
            <span class="status-badge badge-done">✓ مكتمل</span>
          </div>
          <button class="btn" onclick="closeDrawer()">✕</button>
        </div>

        <div class="info-box-gold" style="background:var(--success-bg); border-color:#bbf7d0; color:var(--success-text);">
          ✓ هذا الطلب مكتمل ولا يحتاج إجراء
        </div>

        <div class="panel-card" style="margin-bottom:14px;">
          <h4 class="panel-title" style="font-size:13.5px;">معلومات الطلب</h4>
          <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:6px;"><span>رقم الطلب</span><strong>${order.id}</strong></div>
          <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:6px;"><span>تاريخ الطلب</span><strong>${order.orderDate}</strong></div>
          <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:6px;"><span>تاريخ الإكمال</span><strong>${order.doneDate}</strong></div>
          <div style="display:flex; justify-content:space-between; font-size:13px;"><span>الحالة</span><span class="status-badge badge-done">✓ مكتمل</span></div>
        </div>

        <div class="panel-card">
          <h4 class="panel-title" style="font-size:13.5px;">بيانات العميل</h4>
          <div style="font-size:13px; margin-bottom:6px;"><strong>${order.customer}</strong></div>
          <div style="font-size:13px; margin-bottom:6px; direction:ltr; text-align:right;">01012345678</div>
          <div style="font-size:13px; color:var(--text-secondary);">المنصورة، حي الجامعة، شارع الجمهورية</div>
        </div>
      </div>

      <div class="drawer-footer" style="grid-template-columns:1fr;">
        <button class="btn" onclick="closeDrawer()">إغلاق</button>
      </div>
    `;
  }

  drawer.classList.remove("hidden");
  backdrop.classList.remove("hidden");
}

function closeDrawer() {
  document.getElementById("orderDrawer").classList.add("hidden");
  document.getElementById("drawerBackdrop").classList.add("hidden");
}

function startPreparingOrder(orderId) {
  const order = state.orders.find((o) => o.id === orderId);
  if (order) {
    order.status = "قيد التجهيز";
    order.stage = Math.max(order.stage, 2);
  }
  showToast(`تم بدء تجهيز الطلب ${orderId}`);
  render();
}

function setOrderStage(orderId, stageNum) {
  const order = state.orders.find((o) => o.id === orderId);
  if (order) {
    order.stage = stageNum;
    if (stageNum >= 2 && order.status === "جديد") order.status = "قيد التجهيز";
  }
  showToast(`تم تحديث المرحلة إلى رقم ${stageNum}`);
  render();
}

function advanceOrderStage(orderId) {
  const order = state.orders.find((o) => o.id === orderId);
  if (order && order.stage < 6) {
    order.stage += 1;
    if (order.stage >= 2 && order.status === "جديد") order.status = "قيد التجهيز";
  }
  showToast(`تم تحديث حالة الطلب ${orderId}`);
  render();
}

function addOrderNote(orderId) {
  const textarea = document.getElementById("newNoteInput");
  const text = textarea ? textarea.value.trim() : "";
  if (!text) return;

  if (!state.notesByOrder[orderId]) state.notesByOrder[orderId] = [];
  state.notesByOrder[orderId].push({
    author: "لمسة (العلامة التجارية)",
    time: "الآن",
    text
  });
  state.noteText = "";
  showToast("تمت إضافة الملاحظة بنجاح");
  render();
}

// التشغيل الأولي
render();