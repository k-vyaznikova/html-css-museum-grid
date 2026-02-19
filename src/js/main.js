/**menu */
const hamburgerButton = document.querySelector('.ham-btn');
const menuItems = document.querySelector('.menu');
const body = document.querySelector("body");

hamburgerButton.addEventListener('click', () => {
    
    hamburgerButton.classList.toggle('ham-btn--active');
    menuItems.classList.toggle('menu--active');
    (menuItems.classList.contains("menu--active")) ?
        body.classList.add("for-menu") : body.classList.remove("for-menu");

    const isExpanded = hamburgerButton.classList.contains('active');
    hamburgerButton.setAttribute('aria-expanded', isExpanded);

});





