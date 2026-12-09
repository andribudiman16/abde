
const sidebar = document.getElementById('leftSidebar');
const toggleButton = document.getElementById('sidebarToggle');

toggleButton.addEventListener('click', function () {
    sidebar.classList.toggle('collapsed');
});
