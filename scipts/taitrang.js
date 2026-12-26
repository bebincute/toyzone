// JavaScript Document
var cart = [];
var currentDetailId = null;

function makePlaceholder(text, color) {
  var svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">' +
    '<rect width="100%" height="100%" fill="' + color + '"/>' +
    '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" ' +
    'font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#ffffff">' +
    text +
    "</text></svg>";
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

var products = [
  {
    id: 1,
    name: "HG 1/144 RX-78-2 Gundam (Revive)",
    brand: "Bandai",
    category: "gunpla",
    price: 320000,
    oldPrice: 380000,
    badge: "Bán chạy",
    img: makePlaceholder("HG RX-78-2", "#1e293b"),
    desc: "Kit lắp ráp kinh điển dễ vào khớp, biên độ cử động tốt cho người mới build Gunpla.",
    specs: ["Tỉ lệ: 1/144 (HG)", "Xuất xứ: Nhật Bản", "Yêu cầu: Lắp ráp không cần keo"]
  },
  {
    id: 2,
    name: "RG 1/144 Gundam Unicorn",
    brand: "Bandai",
    category: "gunpla",
    price: 890000,
    oldPrice: 980000,
    badge: "Hot",
    img: makePlaceholder("RG UNICORN", "#be123c"),
    desc: "Tái hiện cơ chế biến hình Destroy Mode chi tiết, phù hợp trưng bày tủ kính.",
    specs: ["Tỉ lệ: 1/144 (RG)", "Phụ kiện: Beam Magnum, Shield", "Khuyến nghị: 15+"]
  },
  {
    id: 3,
    name: "MG 1/100 Barbatos Gundam",
    brand: "Bandai",
    category: "gunpla",
    price: 1180000,
    oldPrice: 1350000,
    badge: "-13%",
    img: makePlaceholder("MG BARBATOS", "#334155"),
    desc: "Khung xương cơ khí rõ ràng, đi kèm Mace và kiếm Katana, dễ tạo dáng hành động.",
    specs: ["Tỉ lệ: 1/100 (MG)", "Hãng: Bandai", "Khuyến nghị: 15+"]
  },
  {
    id: 4,
    name: "SNAA 1/144 Iron Sickie Kay",
    brand: "SNAA",
    category: "third-party",
    price: 420000,
    oldPrice: 490000,
    badge: "Mới về",
    img: makePlaceholder("SNAA 1/144", "#0f766e"),
    desc: "Thiết kế góc cạnh hiện đại, nhiều runner chi tiết sắc nét trong tầm giá dễ tiếp cận.",
    specs: ["Tỉ lệ: 1/144", "Hãng: SNAA", "Phụ kiện: Vũ khí + bệ đỡ"]
  },
  {
    id: 5,
    name: "Motor Nuclear Bai Qi (Alloy Frame)",
    brand: "Motor Nuclear",
    category: "third-party",
    price: 1650000,
    oldPrice: 1850000,
    badge: "Cao cấp",
    img: makePlaceholder("BAI QI 1/72", "#4338ca"),
    desc: "Trang bị khung hợp kim chắc chắn, trọng lượng đầm tay, khớp giữ dáng nặng tốt.",
    specs: ["Tỉ lệ: 1/72", "Hãng: Motor Nuclear", "Chất liệu: Nhựa ABS + Hợp kim"]
  },
  {
    id: 6,
    name: "Action Figure 1/12 Cyber Ninja",
    brand: "ToyZoon Select",
    category: "figure",
    price: 1250000,
    oldPrice: 1450000,
    badge: "1/12 Scale",
    img: makePlaceholder("FIGURE 1/12", "#7c2d12"),
    desc: "Phù hợp ghép diorama hoặc chụp cùng mô hình 1/12, nhiều bàn tay thay thế.",
    specs: ["Tỉ lệ: 1/12", "Khớp: Đa điểm", "Phụ kiện: Hiệu ứng + vũ khí"]
  },
  {
    id: 7,
    name: "Action Figure 1/12 Kamen Knight",
    brand: "ToyZoon Select",
    category: "figure",
    price: 1580000,
    oldPrice: 1750000,
    badge: "Giới hạn",
    img: makePlaceholder("KNIGHT 1/12", "#1d4ed8"),
    desc: "Phiên bản sưu tầm phong cách giáp chiến binh, sơn phủ bóng mờ đều màu.",
    specs: ["Tỉ lệ: 1/12", "Tình trạng: Hàng mới", "Đóng gói: Hộp màu + mút chống sốc"]
  },
  {
    id: 8,
    name: "Kìm cắt mô hình 1 lưỡi chuyên dụng",
    brand: "ToyZoon Tools",
    category: "tool",
    price: 195000,
    oldPrice: 250000,
    badge: "Khuyên dùng",
    img: makePlaceholder("KIM CAT MODEL", "#3f6212"),
    desc: "Lưỡi mỏng hỗ trợ cắt sát runner, giảm sẹo trắng khi làm sạch nub cho Gunpla.",
    specs: ["Loại: Kìm 1 lưỡi", "Tay cầm: Chống trượt", "Ứng dụng: HG / RG / MG"]
  },
  {
    id: 9,
    name: "Bút kẻ lằn Panel Line Accent Black",
    brand: "Tamiya",
    category: "tool",
    price: 115000,
    oldPrice: 135000,
    badge: "Sẵn hàng",
    img: makePlaceholder("PANEL LINE", "#18181b"),
    desc: "Dung dịch kẻ lằn chảy tự nhiên theo rãnh giáp, giúp mô hình có chiều sâu nhanh chóng.",
    specs: ["Màu: Đen (Black)", "Dùng kèm: Tăm bông / cọ mảnh", "Lưu ý: Tránh để đọng trên nhựa giòn"]
  }
];

function formatVND(num) {
  return num.toLocaleString("vi-VN") + "₫";
}

function findProductById(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === id) return products[i];
  }
  return null;
}

function getFilteredProducts() {
  var searchTerm = document.getElementById("searchInput").value.replace(/^\s+|\s+$/g, "").toLowerCase();
  var categoryEl = document.querySelector('input[name="category"]:checked');
  var priceEl = document.querySelector('input[name="price"]:checked');
  var category = categoryEl ? categoryEl.value : "all";
  var priceRange = priceEl ? priceEl.value : "all";
  var sortType = document.getElementById("sortSelect").value;

  var list = [];
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var matchSearch =
      p.name.toLowerCase().indexOf(searchTerm) !== -1 ||
      p.brand.toLowerCase().indexOf(searchTerm) !== -1;
    var matchCat = category === "all" || p.category === category;
    var matchPrice = true;
    if (priceRange === "under500") matchPrice = p.price < 500000;
    else if (priceRange === "500to1500") matchPrice = p.price >= 500000 && p.price <= 1500000;
    else if (priceRange === "over1500") matchPrice = p.price > 1500000;

    if (matchSearch && matchCat && matchPrice) list.push(p);
  }

  if (sortType === "price-asc") list.sort(function (a, b) { return a.price - b.price; });
  if (sortType === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
  if (sortType === "name-asc") list.sort(function (a, b) { return a.name.localeCompare(b.name); });

  return list;
}

function renderProducts() {
  var grid = document.getElementById("productGrid");
  var countEl = document.getElementById("productCount");
  var list = getFilteredProducts();

  countEl.textContent = list.length;

  if (list.length === 0) {
    grid.innerHTML = '<p style="width:100%;background:#fff;padding:30px;text-align:center;border-radius:8px;">Không tìm thấy sản phẩm phù hợp.</p>';
    return;
  }

  var html = "";
  for (var i = 0; i < list.length; i++) {
    var p = list[i];
    html +=
      '<div class="product-card">' +
        '<div class="product-thumb" onclick="openProductDetail(' + p.id + ')">' +
          '<span class="badge">' + p.badge + '</span>' +
          '<img src="' + p.img + '" alt="' + p.name + '">' +
        '</div>' +
        '<div class="product-info">' +
          '<div class="product-brand">' + p.brand + '</div>' +
          '<div class="product-title" onclick="openProductDetail(' + p.id + ')">' + p.name + '</div>' +
          '<div class="product-price">' +
            '<span class="price-current">' + formatVND(p.price) + '</span>' +
            '<span class="price-old">' + formatVND(p.oldPrice) + '</span>' +
          '</div>' +
          '<div class="card-actions">' +
            '<button type="button" class="detail-btn" onclick="openProductDetail(' + p.id + ')">Chi tiết</button>' +
            '<button type="button" class="add-cart-btn" onclick="addToCartWithQty(' + p.id + ', 1)">Thêm vào giỏ</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }
  grid.innerHTML = html;
}

function openProductDetail(id) {
  var p = findProductById(id);
  var modal = document.getElementById("detailModal");
  if (!p || !modal) return;

  currentDetailId = p.id;
  document.getElementById("detailTitle").textContent = "Chi tiết sản phẩm";
  document.getElementById("detailImg").src = p.img;
  document.getElementById("detailImg").alt = p.name;
  document.getElementById("detailBrand").textContent = p.brand;
  document.getElementById("detailName").textContent = p.name;
  document.getElementById("detailPrice").textContent = formatVND(p.price);
  document.getElementById("detailOldPrice").textContent = formatVND(p.oldPrice);
  document.getElementById("detailDesc").textContent = p.desc || "";
  document.getElementById("detailQty").value = 1;

  var specsListEl = document.getElementById("detailSpecs");
  specsListEl.innerHTML = "";
  var specs = p.specs || [];
  for (var i = 0; i < specs.length; i++) {
    var li = document.createElement("li");
    li.textContent = specs[i];
    specsListEl.appendChild(li);
  }

  modal.classList.add("show");
}

function addToCartWithQty(id, qty) {
  var product = findProductById(id);
  if (!product) return;
  var amount = qty && qty > 0 ? qty : 1;

  var existing = null;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      existing = cart[i];
      break;
    }
  }

  if (existing) {
    existing.qty += amount;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: product.price,
      oldPrice: product.oldPrice,
      badge: product.badge,
      img: product.img,
      qty: amount
    });
  }
  updateCartUI();
}

function removeFromCart(id) {
  var nextCart = [];
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id !== id) nextCart.push(cart[i]);
  }
  cart = nextCart;
  updateCartUI();
}

function updateCartUI() {
  var totalQty = 0;
  var totalPrice = 0;
  for (var i = 0; i < cart.length; i++) {
    totalQty += cart[i].qty;
    totalPrice += cart[i].price * cart[i].qty;
  }

  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("cartTotal").textContent = formatVND(totalPrice);

  var itemsEl = document.getElementById("cartItems");
  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="empty-cart">Giỏ hàng của bạn đang trống.</p>';
    return;
  }

  var html = "";
  for (var j = 0; j < cart.length; j++) {
    var item = cart[j];
    html +=
      '<div class="cart-item">' +
        '<div>' +
          '<div class="cart-item-name">' + item.name + ' (x' + item.qty + ')</div>' +
          '<div class="cart-item-price">' + formatVND(item.price * item.qty) + '</div>' +
        '</div>' +
        '<button type="button" class="remove-btn" onclick="removeFromCart(' + item.id + ')">Xóa</button>' +
      '</div>';
  }
  itemsEl.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", function () {
  renderProducts();

  document.getElementById("searchInput").addEventListener("input", renderProducts);
  document.getElementById("searchBtn").addEventListener("click", renderProducts);
  document.getElementById("sortSelect").addEventListener("change", renderProducts);

  var filterInputs = document.querySelectorAll('input[name="category"], input[name="price"]');
  for (var i = 0; i < filterInputs.length; i++) {
    filterInputs[i].addEventListener("change", renderProducts);
  }

  var tagBtns = document.querySelectorAll(".tag-btn");
  for (var j = 0; j < tagBtns.length; j++) {
    tagBtns[j].addEventListener("click", function () {
      document.getElementById("searchInput").value = this.getAttribute("data-search");
      renderProducts();
    });
  }

  var quickLinks = document.querySelectorAll("[data-quick-cat]");
  for (var k = 0; k < quickLinks.length; k++) {
    quickLinks[k].addEventListener("click", function (e) {
      e.preventDefault();
      var cat = this.getAttribute("data-quick-cat");
      var radio = document.querySelector('input[name="category"][value="' + cat + '"]');
      if (radio) {
        radio.checked = true;
        renderProducts();
      }
    });
  }

  document.getElementById("resetFilterBtn").addEventListener("click", function () {
    document.getElementById("searchInput").value = "";
    document.querySelector('input[name="category"][value="all"]').checked = true;
    document.querySelector('input[name="price"][value="all"]').checked = true;
    document.getElementById("sortSelect").value = "default";
    renderProducts();
  });

  var cartModal = document.getElementById("cartModal");
  document.getElementById("openCartBtn").addEventListener("click", function () {
    cartModal.classList.add("show");
  });
  document.getElementById("closeCartBtn").addEventListener("click", function () {
    cartModal.classList.remove("show");
  });
  cartModal.addEventListener("click", function (e) {
    if (e.target === cartModal) cartModal.classList.remove("show");
  });

  var detailModal = document.getElementById("detailModal");
  if (detailModal) {
    document.getElementById("closeDetailBtn").addEventListener("click", function () {
      detailModal.classList.remove("show");
    });
    detailModal.addEventListener("click", function (e) {
      if (e.target === detailModal) detailModal.classList.remove("show");
    });
    document.getElementById("detailAddCartBtn").addEventListener("click", function () {
      var qty = parseInt(document.getElementById("detailQty").value, 10) || 1;
      addToCartWithQty(currentDetailId, qty);
      detailModal.classList.remove("show");
      cartModal.classList.add("show");
    });
  }

  document.getElementById("checkoutBtn").addEventListener("click", function () {
    if (cart.length === 0) {
      alert("Giỏ hàng đang trống!");
      return;
    }
    alert("Cảm ơn bạn đã đặt hàng tại ToyZoon! Đơn hàng đã được ghi nhận.");
    cart = [];
    updateCartUI();
    cartModal.classList.remove("show");
  });
	// Chuyển mục trên 1 file index.html (không gây Not Found)
  var navLinks = document.querySelectorAll("[data-nav]");
  var secMap = {
    home: document.getElementById("sec-home"),
    products: document.getElementById("sec-home"),
    about: document.getElementById("sec-about"),
    auth: document.getElementById("sec-auth"),
    contact: document.getElementById("sec-contact")
  };
  var titleMap = {
    home: "Trang chủ & Sản phẩm",
    products: "Danh mục sản phẩm",
    about: "Giới thiệu",
    auth: "Đăng ký & Đăng nhập",
    contact: "Liên hệ"
  };

  for (var n = 0; n < navLinks.length; n++) {
    navLinks[n].addEventListener("click", function (e) {
      var key = this.getAttribute("data-nav");
      if (!secMap[key]) return;
      e.preventDefault();
      Object.keys(secMap).forEach(function (k) {
        if (secMap[k]) secMap[k].style.display = "none";
      });
      secMap[key].style.display = "block";
      var bc = document.getElementById("breadcrumbCurrent");
      if (bc) bc.textContent = titleMap[key] || "ToyZoon";
      if (key === "products") {
        var prodSec = document.getElementById("sec-products");
        if (prodSec) prodSec.scrollIntoView({ behavior: "smooth" });
      }
      if (window.jQuery) {
        jQuery(".navbar a").removeClass("active");
        jQuery('.navbar a[data-nav="' + key + '"]').addClass("active");
      }
    });
  }

  var regForm = document.getElementById("registerForm");
  if (regForm) {
    regForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("regName").value.trim();
      var email = document.getElementById("regEmail").value.trim();
      var pass = document.getElementById("regPass").value;
      var msg = document.getElementById("regMsg");
      if (!name || !email || pass.length < 6) {
        msg.style.color = "#b91c1c";
        msg.textContent = "Nhập đủ tên, email và mật khẩu từ 6 ký tự.";
        return;
      }
      localStorage.setItem("toyzoon_user", JSON.stringify({ name: name, email: email, pass: pass }));
      msg.style.color = "#15803d";
      msg.textContent = "Đăng ký thành công cho " + name + "!";
    });
  }

  var loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("loginEmail").value.trim();
      var pass = document.getElementById("loginPass").value;
      var msg = document.getElementById("loginMsg");
      var saved = null;
      try { saved = JSON.parse(localStorage.getItem("toyzoon_user")); } catch (err) {}
      if (saved && saved.email === email && saved.pass === pass) {
        msg.style.color = "#15803d";
        msg.textContent = "Xin chào " + saved.name + "!";
      } else {
        msg.style.color = "#b91c1c";
        msg.textContent = "Sai email hoặc mật khẩu (hoặc chưa đăng ký).";
      }
    });
  }

  var contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("contactName").value.trim();
      var text = document.getElementById("contactMsg").value.trim();
      var status = document.getElementById("contactStatus");
      if (!name || !text) {
        status.style.color = "#b91c1c";
        status.textContent = "Vui lòng nhập tên và nội dung liên hệ.";
        return;
      }
      status.style.color = "#15803d";
      status.textContent = "Đã gửi liên hệ của " + name + "!";
      contactForm.reset();
    });
  }
});