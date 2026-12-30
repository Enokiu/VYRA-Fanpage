const angle = 20;
const rotateCard = window;

const lerp = (start, end, amount) => {
	return (1 - amount) * start + amount * end;
};

const remap = (value, oldMax, newMax) => {
	const newValue = ((value + oldMax) * (newMax * 2)) / (oldMax * 2) - newMax;
	return Math.min(Math.max(newValue, -newMax), newMax);
};

// Card Rotation for Profile
window.addEventListener("DOMContentLoaded", (event) => {
	const cards = document.querySelectorAll(".card");
	cards.forEach((e) => {
		e.dataset.rotateX = 0;
		e.dataset.rotateY = 0;
		e.addEventListener("mousemove", (event) => {
			const rect = e.getBoundingClientRect();
			const centerX = (rect.left + rect.right) / 2 + window.scrollX;
			const centerY = (rect.top + rect.bottom) / 2 + window.scrollY;
			const posX = event.pageX - centerX;
			const posY = event.pageY - centerY;
			const x = remap(posX, rect.width / 2, angle);
			const y = remap(posY, rect.height / 2, angle);
			e.dataset.rotateX = x;
			e.dataset.rotateY = -y;
		});

		e.addEventListener("mouseout", (event) => {
			if (e.contains(event.relatedTarget)) return;
			e.dataset.rotateX = 0;
			e.dataset.rotateY = 0;
		});
	});

	const update = () => {
		cards.forEach((e) => {
			let currentX = parseFloat(e.style.getPropertyValue('--rotateY'));
			let currentY = parseFloat(e.style.getPropertyValue('--rotateX'));
			if (isNaN(currentX)) currentX = 0;
			if (isNaN(currentY)) currentY = 0;
			const x = lerp(currentX, e.dataset.rotateX, 0.05);
			const y = lerp(currentY, e.dataset.rotateY, 0.05);
			e.style.setProperty("--rotateY", x + "deg");
			e.style.setProperty("--rotateX", y + "deg");
		})
	}
	setInterval(update, 1000 / 60)
});


const navigation = document.querySelector('.dark-header');
const icons = document.querySelector('.fixed-icon');

const updateIcons = () => {
	icons.style.visibility = navigation.getBoundingClientRect().bottom > icons.offsetTop ? 'hidden' : 'visible';
};

updateIcons();
window.addEventListener('load', updateIcons);
window.addEventListener('resize', updateIcons);
window.addEventListener('scroll', updateIcons, { passive: true });


// Lokales Video
const video = document.querySelector('.video-container video');
const banner = document.querySelector('.video-banner');

banner.hidden = false;
video.controls = false;

banner.addEventListener('click', () => {
	banner.hidden = true;
	video.controls = true;
	video.play();
});

video.addEventListener('ended', () => {
	video.controls = false;
	banner.hidden = false;
});


// Discography Slider, with autoplay
var swiper = new Swiper('.blog-slider', {
	spaceBetween: 30,
	effect: 'fade',
	fadeEffect: {
		crossFade: true,
	},
	loop: true,
	mousewheel: {
		invert: false,
	},
	pagination: {
		el: '.blog-slider__pagination',
		clickable: true,
	},
	autoplay: {
		delay: 5000,
	},
	on: {
		slideChange: function () {
			$('.blog-slider__item').removeClass('active');
			$('.swiper-slide-active').closest('.blog-slider__item').addClass('active');
		}
	}
});



//Headerscroll
document.querySelectorAll('.dark-header a').forEach(anchor => {
	anchor.addEventListener('click', function (e) {
		e.preventDefault();

		const targetElement = document.querySelector(this.getAttribute('href'));
		const offset = 100;

		if (targetElement) {
			window.scrollTo({
				top: targetElement.offsetTop - offset,
				behavior: 'smooth'
			});
		}
	});
});
