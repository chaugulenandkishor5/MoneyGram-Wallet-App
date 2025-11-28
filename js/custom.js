const countries = [
	{ name: "UNITED STATES", flag: "images/flags/us.svg" },
	{ name: "MEXICO", flag: "images/flags/mexico.svg" },
	{ name: "BRAZIL", flag: "images/flags/brazil.svg" },
	{ name: "PHILIPPINES", flag: "images/flags/philippines.svg" },
	{ name: "UNITED KINGDOM", flag: "images/flags/uk.svg" },
	{ name: "MALAYSIA", flag: "images/flags/malaysia.svg" },
	{ name: "MOROCCO", flag: "images/flags/morocco.svg" },
	{ name: "NIGERIA", flag: "images/flags/nigeria.svg" },
	{ name: "NORWAY", flag: "images/flags/norway.svg" },
	{ name: "BOLIVIA", flag: "images/flags/bolivia.svg" },
	{ name: "ECUADOR", flag: "images/flags/equador.svg" },
	{ name: "PORTUGAL", flag: "images/flags/portugal.svg" },
	{ name: "EL SALVADOR", flag: "images/flags/salvador.svg" },
	{ name: "SIERRA LEONE", flag: "images/flags/sierra-leon.svg" },
	{ name: "SPAIN", flag: "images/flags/spain.svg" },
	{ name: "SWEDEN", flag: "images/flags/sweden.svg" },
	{ name: "THAILAND", flag: "images/flags/thailand.svg" },
	{ name: "TURKS AND CAICOS ISLANDS", flag: "images/flags/turks.svg" },
	{ name: "UGANDA", flag: "images/flags/uganda.svg" }
];

function init_available_countries() {
	const $countryList = $(".country-list ul");
	let displayedCountries = [];
	let currentIndex = 0;
	const isMobile = window.innerWidth <= 768; // Adjust this breakpoint as needed

	function renderCountryContent(country) {
		return `<span><img src="${country.flag}" alt=""></span>${country.name}`;
	}

	function shuffleArray(array) {
		for (let i = array.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[array[i], array[j]] = [array[j], array[i]];
		}
	}

	function updateDisplay() {
		if (isMobile) {
			currentIndex = (currentIndex + 1) % countries.length;
			const newCountry = countries[currentIndex];

			$countryList.children('li').fadeOut(500, function () {
				$(this).html(renderCountryContent(newCountry)).fadeIn(500);
			});
		} else {
			const otherCountries = countries.slice(1);
			shuffleArray(otherCountries);

			const newDisplayedCountries = [countries[0], ...otherCountries.slice(0, 4)];

			$countryList.children('li').each(function (index) {
				const $li = $(this);
				const newCountry = newDisplayedCountries[index];

				if (index === 0 || $li.text() === newCountry.name) {
					return;
				}

				const newContent = renderCountryContent(newCountry);

				$li.fadeOut(500, function () {
					$li.html(newContent).fadeIn(500);
				});
			});

			displayedCountries = newDisplayedCountries;
		}
	}

	$countryList.empty();
	if (isMobile) {
		const $li = $(`<li>${renderCountryContent(countries[0])}</li>`);
		$countryList.append($li);
	} else {
		for (let i = 0; i < 5; i++) {
			const country = i < countries.length ? countries[i] : { name: "", flag: "" };
			const $li = $(`<li>${renderCountryContent(country)}</li>`);
			$countryList.append($li);
		}
		displayedCountries = countries.slice(0, 5);
	}

	setInterval(updateDisplay, 2500);
}

$(document).ready(function (e) {
	init_available_countries();

	if ($('.feature-slider').length) {
		$('.feature-slider').slick({
			dots: true,
			rows: 2,
			slidesToShow: 3,
			slidesToScroll: 1,
			autoplay: false,
			centerMode: false,
			arrows: false,
			pauseOnHover: false,
			pauseOnFocus: false,
			responsive: [{
				breakpoint: 1025,
				settings: {
					slidesToShow: 2,
					slidesToScroll: 1,
					infinite: true,
					rows: 1,
				}
			},
			{
				breakpoint: 769,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					rows: 1,
					centerMode: false,
				}
			},
			{
				breakpoint: 600,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					rows: 1,
					centerMode: false,
					centerPadding: '25px',
				}
			}
			]
		});
	}

	if ($('.usdc-slider').length) {
		$('.usdc-slider').slick({
			dots: true,
			slidesToShow: 3,
			slidesToScroll: 1,
			autoplay: false,
			centerMode: false,
			arrows: false,
			pauseOnHover: false,
			pauseOnFocus: false,
			responsive: [{
				breakpoint: 1025,
				settings: {
					slidesToShow: 2,
					slidesToScroll: 1,
					infinite: true,
					rows: 1,
				}
			},
			{
				breakpoint: 769,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					rows: 1,
					centerMode: false,
				}
			},
			{
				breakpoint: 600,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					rows: 1,
					centerMode: false,
					centerPadding: '25px',
				}
			}
			]
		});
	}

	$(".language-selector-submit").addClass("disabled");

	$(".lang_selector__value").on("click", function (e) {
		e.preventDefault();
		$(this).parents(".lang_selector").toggleClass("show");
	});

	$(".lang_selector .btn-close").on("click", function (e) {
		e.preventDefault();
		$(".lang_selector").removeClass("show");
	});

	$(".selected-location").on("click", function (e) {
		e.preventDefault();
		$(this).toggleClass("show");
		$(this).parents('.select-country-cont').find(".location-list").slideToggle()
	});

	$(".location-list li").on("click", function (e) {
		e.preventDefault();
		var location_flag = $(this).find("img").attr("src");
		var location_name = $(this).text();
		var xid = $(this).attr("data-xid");

		$("#holder li").removeClass("selected");
		$(".language-list li").remove();
		$("#holder li[data-xid='" + xid + "']").addClass("selected");
		$(".selected-language span").text($("#holder li.selected").eq(0).text());
		$("#holder li.selected").clone().appendTo(".language-list");
		$(".language-list li").removeClass("selected");
		$(".language-list li").eq(0).addClass("selected");

		$(".selected-location img").attr("src", location_flag);
		$(".selected-location span").text(location_name);

		$(".selected-location").removeClass("show");
		$(".location-list").slideUp();
		$(".language-selector-submit").removeClass("disabled");
	});

	$(".selected-language").on("click", function (e) {
		e.preventDefault();
		$(this).toggleClass("show");
		$(this).siblings(".language-list").slideToggle()
	});

	$(document).on("click", ".language-list li", function (e) {
		e.preventDefault();
		var language_name = $(this).text();

		$(".language-list li").removeClass("selected");
		$(this).addClass("selected");
		$(".selected-language span").text(language_name);

		$(".selected-language").removeClass("show");
		$(".language-list").slideUp();
		$(".language-selector-submit").removeClass("disabled");
	});

	$(".language-selector-submit").on("click", function (e) {
		e.preventDefault();
		var selected_language = $(".language-list li.selected")
		var url = selected_language.attr("data-url");
		window.location.href = url;
	});

	$('.footer-grey .footer-links .title-container').click(function (e) {
		if ($(window).innerWidth() <= 767) {
			e.preventDefault()
			jQuery(this).find('i').toggleClass('active');
			jQuery(this).siblings(".footer-grey .footer-links ul").slideToggle();
		}
	});

	if (jQuery(".question_accordion").length) {
		jQuery(".question_accordion").accordion({
			questionClass: '.question',
			answerClass: '.content',
			itemClass: '.column-item'
		});
	}
});

stickyElem = document.querySelector(".sticky-link");
if (stickyElem) {
	currStickyPos = stickyElem.getBoundingClientRect().top + window.pageYOffset;
	window.onscroll = function () {
		if (window.pageYOffset > currStickyPos) {
			stickyElem.style.position = "fixed";
			stickyElem.style.top = "78px";
			stickyElem.style.backgroundColor = "#080808";
		} else {
			stickyElem.style.position = "relative";
			stickyElem.style.top = "initial";
			stickyElem.style.backgroundColor = "transparent";
		}
	}
}