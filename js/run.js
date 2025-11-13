// --- 1. Rasm Galereyasi ---
var mainImage = document.getElementById('main-image');
var thumbnails = document.querySelectorAll('.thumb');

thumbnails.forEach(function (thumb) {
	thumb.addEventListener('click', function () {
		thumbnails.forEach(function (t) {
			t.classList.remove('active');
		});
		this.classList.add('active');
		mainImage.src = this.dataset.src;
	});
});

var colorDots = document.querySelectorAll('.color-dot');

colorDots.forEach(function (dot) {
	dot.addEventListener('click', function () {
		colorDots.forEach(function (d) {
			d.classList.remove('active');
		});
		this.classList.add('active');
	});
});

let sizeBoxes = document.querySelectorAll('.size-box');

sizeBoxes.forEach(function (box) {
	box.addEventListener('click', function () {
		sizeBoxes.forEach(function (b) {
			b.classList.remove('active');
		});
		this.classList.add('active');
	});
});

let minusBtn = document.getElementById('qty-minus');
let plusBtn = document.getElementById('qty-plus');
let qtyInput = document.getElementById('qty-input');

minusBtn.addEventListener('click', function () {
	let currentValue = parseInt(qtyInput.value);
	if (currentValue > 1) {
		qtyInput.value = currentValue - 1;
	}
});

plusBtn.addEventListener('click', function () {
	var currentValue = parseInt(qtyInput.value);
	qtyInput.value = currentValue + 1;
});
