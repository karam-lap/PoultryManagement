// ✅ فحص هل المستخدم عنده token محفوظ بالفعل
(async () => {
  const token = localStorage.getItem("token");
  if (token) {
    try {
      const res = await fetch("/api/me", {
        headers: { "Authorization": "Bearer " + token }
      });
      const data = await res.json();
      if (data.user) {
        // المستخدم عنده حساب وصالح
        window.location.href = "dashboard.html";
      }
    } catch (err) {
      console.error("Token check failed:", err);
      // يفضل في صفحة تسجيل الدخول
    }
  }
})();

// ✅ عند تسجيل الدخول
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = e.target.email.value.trim();
  const password = e.target.password.value.trim();

  try {
    const res = await fetch("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    const msgDiv = document.getElementById("message");

    if (data.ok && data.token) {
      // حفظ الـ token في localStorage
      localStorage.setItem("token", data.token);

      msgDiv.innerHTML = "✅ تم تسجيل الدخول بنجاح!";
      msgDiv.style.color = "green";
      setTimeout(() => window.location.href = "dashboard.html", 1500);
    } else {
      msgDiv.innerHTML = "❌ " + (data.error || "حدث خطأ");
      msgDiv.style.color = "red";
    }
  } catch (err) {
    console.error(err);
    alert("⚠️ خطأ في الاتصال بالسيرفر");
  }
});

// ✅ إظهار/إخفاء كلمة السر
document.getElementById("togglePassword").addEventListener("click", () => {
  const password = document.getElementById("password");
  const type = password.getAttribute("type") === "password" ? "text" : "password";
  password.setAttribute("type", type);
});