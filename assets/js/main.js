// Smooth scroll for 'View Portfolio' button
document.addEventListener('DOMContentLoaded', function() {
	var btn = document.querySelector('.hero-button');
	if (btn) {
		btn.addEventListener('click', function(e) {
			e.preventDefault();
			window.scrollTo({
				top: window.innerHeight * 1,
				behavior: 'smooth'
			});
		});
	}
});
