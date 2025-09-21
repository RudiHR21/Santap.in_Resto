const navLinks = document.querySelectorAll(".navbar .nav-links li a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    // hapus class active dari semua link
    navLinks.forEach(l => l.classList.remove("active"));

    // tambahkan class active ke link yang diklik
    link.classList.add("active");
  });
});
