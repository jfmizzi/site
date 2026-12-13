const header = document.querySelector('header');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
const mobile = matchMedia('(max-width: 600px)');
const background = document.querySelectorAll('main, footer, .brand, .skip-link');

function setMenu(open) {	
	header.classList.toggle('menu-open', open);
	document.documentElement.classList.toggle('menu-open', open);

	toggle.setAttribute('aria-expanded', String(open));
	toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');

	if(open === false && nav.contains(document.activeElement) && mobile.matches) {
		toggle.focus();
	}

	nav.inert = mobile.matches && !open;

	background.forEach(element => {
		element.inert = open;
	});
}

toggle.addEventListener('click', () => {
    header.classList.add('menu-animated');
    setMenu(!header.classList.contains('menu-open'));
});

document.addEventListener('keydown', event => {
	if(event.key === 'Escape' && header.classList.contains('menu-open')) {
		setMenu(false);
		toggle.focus();
	}
});

mobile.addEventListener('change', () => {
	setMenu(false)
});

window.addEventListener('pageshow', () => {
    header.classList.remove('menu-animated');
    setMenu(false);
});

header.classList.add('menu-ready');

setMenu(false);