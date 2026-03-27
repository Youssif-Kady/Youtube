const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const mainContent = document.querySelector('.main-content');
const overlay = document.getElementById('sidebarOverlay');
const chips = document.querySelectorAll('.chip');

let isMobile = window.innerWidth <= 768;
let sidebarOpen = true;

function updateLayout() {
  isMobile = window.innerWidth <= 768;
  if (isMobile) {
    sidebar.classList.remove('collapsed');
    sidebar.classList.remove('mobile-open');
    mainContent.classList.remove('expanded');
    overlay.classList.remove('active');
    sidebarOpen = false;
  } else {
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('active');
    if (!sidebarOpen) {
      sidebar.classList.add('collapsed');
      mainContent.classList.add('expanded');
    } else {
      sidebar.classList.remove('collapsed');
      mainContent.classList.remove('expanded');
    }
  }
}

menuBtn.addEventListener('click', function () {
  if (isMobile) {
    const isOpen = sidebar.classList.contains('mobile-open');
    if (isOpen) {
      sidebar.classList.remove('mobile-open');
      overlay.classList.remove('active');
    } else {
      sidebar.classList.add('mobile-open');
      overlay.classList.add('active');
    }
  } else {
    sidebarOpen = !sidebarOpen;
    sidebar.classList.toggle('collapsed', !sidebarOpen);
    mainContent.classList.toggle('expanded', !sidebarOpen);
  }
});

overlay.addEventListener('click', function () {
  sidebar.classList.remove('mobile-open');
  overlay.classList.remove('active');
});

chips.forEach(function (chip) {
  chip.addEventListener('click', function () {
    chips.forEach(function (c) { c.classList.remove('active'); });
    chip.classList.add('active');
  });
});

window.addEventListener('resize', updateLayout);

updateLayout();
