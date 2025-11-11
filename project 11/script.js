
class PoultryCycle {
  constructor() {
    this.dailyData = JSON.parse(localStorage.getItem("dailyData")) || [];
  }

  addDay(day, birds, feed, medicine, waste, additions) {
    const entry = { day, birds, feed, medicine, waste, additions };
    this.dailyData.push(entry);
    localStorage.setItem("dailyData", JSON.stringify(this.dailyData));
    this.renderTable();
    this.renderChart();
  }

  renderTable() {
    const tbody = document.querySelector("#summary-table tbody");
    tbody.innerHTML = "";
    this.dailyData.forEach(d => {
      const row = `<tr>
        <td>${d.day}</td>
        <td>${d.birds}</td>
        <td>${d.feed}</td>
        <td>${d.medicine}</td>
        <td>${d.waste}</td>
        <td>${d.additions.join(", ")}</td>
        <td><button class="btn btn-danger btn-sm delete-row">حذف</button></td>
      </tr>`;
      tbody.innerHTML += row;
    });

    document.addEventListener("click", function(e) {
  if (e.target.classList.contains("delete-row")) {
    e.target.closest("tr").remove();
  }
});

  }

  calculateFinal(data) {
    let totalExpenses = (+data.salaries || 0) + (+data.electricity || 0) + (+data.expenses || 0) +
                        (+data.bought || 0) + (+data.feedcost || 0);
    let profit = (+data.sold || 0) - totalExpenses;
    return { totalExpenses, profit };
  }

  renderChart() {
    const ctx = document.getElementById('chart').getContext('2d');
    const labels = this.dailyData.map(d => d.day);
    const feedData = this.dailyData.map(d => +d.feed);

    if (window.myChart) window.myChart.destroy();

    window.myChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Feed Consumption (Kg)',
          data: feedData,
          backgroundColor: 'rgba(54, 162, 235, 0.6)'
        }]
      },
      options: { responsive: true, scales: { y: { beginAtZero: true } } }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const cycle = new PoultryCycle();
  cycle.renderTable();
  cycle.renderChart();

  document.getElementById("daily-form").addEventListener("submit", e => {
    e.preventDefault();
    const additions = [];
    document.querySelectorAll(".addition-input").forEach(input => {
      if (input.value.trim() !== "") additions.push(input.value.trim());
    });

    cycle.addDay(
      document.getElementById("day").value,
      document.getElementById("birds").value,
      document.getElementById("feed").value,
      document.getElementById("medicine").value,
      document.getElementById("waste").value,
      additions
    );
  });

  document.getElementById("addition-fields").addEventListener("input", e => {
    if (e.target.classList.contains("addition-input") && e.target.value.trim() !== "") {
      const newInput = document.createElement("input");
      newInput.type = "text";
      newInput.name = "addition[]";
      newInput.className = "form-control addition-input mt-2";
      document.getElementById("addition-fields").appendChild(newInput);
    }
  });

  document.getElementById("final-form").addEventListener("submit", e => {
    e.preventDefault();
    const formData = {
      workers: document.getElementById("workers").value,
      salaries: document.getElementById("salaries").value,
      electricity: document.getElementById("electricity").value,
      expenses: document.getElementById("expenses").value,
      sold: document.getElementById("sold").value,
      bought: document.getElementById("bought").value,
      feedcost: document.getElementById("feedcost").value,
      feedconsumed: document.getElementById("feedconsumed").value,
      supervisor: document.getElementById("supervisor").value,
      notes: document.getElementById("notes").value
    };
    const result = cycle.calculateFinal(formData);
    document.getElementById("final-result").innerHTML =
      `💸 Total Expenses: ${result.totalExpenses} EGP <br> 📈 Profit: ${result.profit} EGP`;
  });
});



// ازرار الايكونات الناف
 document.getElementById('cartIcon').addEventListener('click', function() {
      document.getElementById('popupBody').innerHTML = '<h2>Cart Items</h2><p>Your cart is currently empty.</p>';
      document.getElementById('popup').style.display = 'flex';
    });
    document.getElementById('favIcon').addEventListener('click', function() {
      document.getElementById('popupBody').innerHTML = '<h2>Favorite Items</h2><p>You have no favorite items.</p>';
      document.getElementById('popup').style.display = 'flex';
    });
    document.getElementById('searchIcon').addEventListener('click', function() {
      document.getElementById('popupBody').innerHTML = '<h2>Search</h2><input type="text" placeholder="Search..." style="width:80%; padding:10px; margin-top:10px;">';
      document.getElementById('popup').style.display = 'flex';
    });
    document.getElementById('closePopup').addEventListener('click', function() {
      document.getElementById('popup').style.display = 'none';
    });
    window.onclick = function(event) {
      if (event.target == document.getElementById('popup')) {
        document.getElementById('popup').style.display = 'none';
      }
    }



  const toggleBtn = document.getElementById("toggleBtn");
  const btnText = document.getElementById("btnText");
  const arrowIcon = toggleBtn.querySelector(".arrow-icon");
  const collapseEl = document.getElementById("moreText");

  collapseEl.addEventListener("show.bs.collapse", () => {
    btnText.textContent = "اقرأ أقل";
    arrowIcon.classList.add("rotate");
  });

  collapseEl.addEventListener("hide.bs.collapse", () => {
    btnText.textContent = "اقرأ المزيد";
    arrowIcon.classList.remove("rotate");
  });



// 🔍 البحث المباشر
const searchInput = document.getElementById("search");
searchInput.addEventListener("keyup", function () {
  let filter = searchInput.value.toLowerCase();
  let cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    let text = card.innerText.toLowerCase();
    card.style.display = text.includes(filter) ? "" : "none";
  });
});


function showSlide() {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) slide.classList.add("active");
  });
  index = (index + 1) % slides.length;
}
showSlide();
setInterval(showSlide, 3000);

// ✨ أنيميشن عند تحميل الكروت
window.addEventListener("load", () => {
  let cards = document.querySelectorAll(".card");
  cards.forEach((card, i) => {
    setTimeout(() => {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, i * 200);
  });
});



// market//
let favCount = 0;
let cartCount = 0;

document.addEventListener("click", function(e) {
  // زر المفضلة
  if (e.target.classList.contains("fav-btn")) {
    if (e.target.classList.toggle("active")) {
      favCount++;
      e.target.textContent = "✔ تمت الإضافة";
    } else {
      favCount--;
      e.target.textContent = "مفضل";
    }
    document.getElementById("fas fa-heart").textContent = favCount;
  }

  // زر العربة
  if (e.target.classList.contains("cart-btn")) {
    cartCount++;
    document.getElementById("fa-solid fa-bag-shopping").textContent = cartCount;
    e.target.textContent = "✔ تمت الإضافة";
    e.target.disabled = true;
  }
});





// البحث عن الشركات
document.getElementById("searchBox").addEventListener("keyup", function() {
  let searchVal = this.value.toLowerCase();
  document.querySelectorAll("#cardsContainer .card").forEach(card => {
    let title = card.querySelector(".card-title").textContent.toLowerCase();
    card.parentElement.style.display = title.includes(searchVal) ? "block" : "none";
  });
});


  // ننتظر تحميل الصفحة عشان العنصر موجود
  document.addEventListener('DOMContentLoaded', function () {
    const toggle = document.getElementById('togglePassword');
    const passInput = document.getElementById('password');

    if (!toggle || !passInput) {
      console.warn('العنصر غير موجود: تأكد من وجود id="password" و id="togglePassword"');
      return;
    }

    // دعم لوحة المفاتيح (Enter / Space)
    toggle.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggle.click();
      }
    });

    toggle.addEventListener('click', function (e) {
      e.preventDefault(); // يمنع أي سلوك افتراضي
      const isPassword = passInput.getAttribute('type') === 'password';
      passInput.setAttribute('type', isPassword ? 'text' : 'password');

      // نغيّر الأيقونة والحالة لأغراض الوصول
      this.textContent = isPassword ? '🙈' : '👁️';
      this.setAttribute('aria-pressed', isPassword ? 'true' : 'false');
    });
  });


// تسجيل الدخول
document.getElementById("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const fullname = e.target.fullname.value.trim();
  const nationalID = e.target.nationalID.value.trim();
  const farmName = e.target.farmName.value.trim();
  const email = e.target.email.value.trim();
  const password = e.target.password.value.trim();
  const services = e.target.services.value;
  const serviceRequest = e.target.serviceRequest.value.trim();

  try {
    const res = await fetch("/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullname, nationalID, farmName, email, password, services, serviceRequest })
    });
    const data = await res.json();

    const msgDiv = document.getElementById("message");
    if (data.ok) {
      msgDiv.innerHTML = "✅ تم التسجيل بنجاح!";
      msgDiv.style.color = "green";
      setTimeout(() => window.location.href = "login.html", 1500);
    } else {
      msgDiv.innerHTML = "❌ " + (data.error || "حدث خطأ");
      msgDiv.style.color = "red";
    }
  } catch (err) {
    console.error(err);
    alert("⚠️ خطأ في الاتصال بالسيرفر");
  }
});

// // إظهار/إخفاء كلمة السر

let pass1 = document.getElementById("togglePassword")
let pass2 = document.getElementById("password")

if (togglePassword && passwordInput) {
     togglePassword.addEventListener("click", () => {
       let type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
       passwordInput.setAttribute("type", type);

       // تغيير الأيقونة حسب الحالة
     });      togglePassword.textContent = type === "password" ? "👁️" : "🙈";
}

// document.addEventListener("DOMContentLoaded", () => {
//   let togglePassword = document.getElementById("togglePassword");
//   let passwordInput = document.getElementById("password");

//   if (togglePassword && passwordInput) {
//     togglePassword.addEventListener("click", () => {
//       let type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
//       passwordInput.setAttribute("type", type);

//       // تغيير الأيقونة حسب الحالة
//       togglePassword.textContent = type === "password" ? "👁️" : "🙈";
//     });
//   }
// });



