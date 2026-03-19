document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.getElementById('mainNav');
    const reveals = document.querySelectorAll('.reveal');
    const projectModal = document.getElementById('projectModal');

    function handleNavbar() {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    }

    function revealOnScroll() {
        const triggerBottom = window.innerHeight * 0.88;

        reveals.forEach(item => {
            const rect = item.getBoundingClientRect();
            if (rect.top < triggerBottom) {
                item.classList.add('active');
            }
        });
    }

    handleNavbar();
    revealOnScroll();

    window.addEventListener('scroll', handleNavbar);
    window.addEventListener('scroll', revealOnScroll);

    if (projectModal) {
        projectModal.addEventListener('show.bs.modal', function (event) {
            const trigger = event.relatedTarget;

            const title = trigger.getAttribute('data-title');
            const image = trigger.getAttribute('data-image');
            const description = trigger.getAttribute('data-description');
            const tech = trigger.getAttribute('data-tech');
            const features = trigger.getAttribute('data-features');

            document.getElementById('modalProjectTitle').textContent = title;
            document.getElementById('modalProjectImage').src = image;
            document.getElementById('modalProjectImage').alt = title;
            document.getElementById('modalProjectDescription').textContent = description;
            document.getElementById('modalProjectTech').textContent = tech;
            document.getElementById('modalProjectFeatures').textContent = features;
        });
    }
});