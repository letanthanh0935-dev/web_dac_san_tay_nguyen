// main.js — tương tác nhỏ dùng chung cho website Đặc Sản Tây Nguyên

document.addEventListener("DOMContentLoaded", () => {
  // Menu điều hướng dạng hamburger trên màn hình nhỏ
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.querySelector(".nav-list");

  if (navToggle && navList) {
    const closeMenu = () => {
      navList.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Đóng menu sau khi chọn một liên kết
    navList.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Đóng menu khi mở rộng cửa sổ sang kích thước desktop
    const desktopQuery = window.matchMedia("(min-width: 760px)");
    desktopQuery.addEventListener("change", (e) => {
      if (e.matches) closeMenu();
    });
  }

  // Phản hồi khi bấm "Thêm vào giỏ hàng" (chỉ minh hoạ giao diện, chưa có giỏ hàng thật)
  document.querySelectorAll(".btn-primary").forEach((btn) => {
    if (btn.tagName === "BUTTON" && btn.textContent.includes("giỏ hàng")) {
      const original = btn.textContent;
      btn.addEventListener("click", () => {
        btn.textContent = "Đã thêm vào giỏ ✓";
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = original;
          btn.disabled = false;
        }, 1800);
      });
    }
  });
});
