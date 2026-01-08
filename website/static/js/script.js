// Toggle navbar menu on mobile
document.getElementById('navbar-toggle').addEventListener('click', function() {
    const menu = document.getElementById('navbar-menu');
    menu.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.navbar-link').forEach(link => {
    link.addEventListener('click', function() {
        document.getElementById('navbar-menu').classList.remove('active');
    });
});
