
let ulList = document.querySelector('header nav>ul');
let link = document.querySelectorAll('header ul a');
let humborger = document.querySelector('.humborger');

humborger.addEventListener('click', () => {
    humborger.classList.toggle('active');
    ulList.classList.toggle('active');
})

link.forEach(n => n.addEventListener('click', () => {
    humborger.classList.remove('active');
    ulList.classList.remove('active');
}))


document.addEventListener('DOMContentLoaded', () => {

    const sections = document.querySelectorAll('section');

    const navLinks = document.querySelectorAll('ul li>a');

    function updateActiveLink() {

        const scrollPosition = window.scrollY + 50;

        const index = Array.from(sections).findIndex(section =>
            scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight
        );

        navLinks.forEach((link) => link.classList.remove('active'));
 
        if (index !== -1) {
            navLinks[index].classList.add('active');
        }
    }
 
    updateActiveLink();

    window.addEventListener('scroll', updateActiveLink);
});



function showItems(sectionId) {
    const buttons = document.querySelectorAll('.menu-button');
    const sections = document.querySelectorAll('.menu-items');

    sections.forEach(section => {
        if (section.id === sectionId) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });

    buttons.forEach(button => {
        if (button.getAttribute('onclick').includes(sectionId)) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
}


const swiper1 = new Swiper('.swiper1', {
    loop: true,
    autoplay: {
        delay: 2500, 
        disableOnInteraction: false, 
    },
    pagination: {
        el: '.swiper-pagination1',
        clickable: true,
    },
    breakpoints: {
        "320": {
            "slidesPerView": 1,
            "spaceBetween": 40
        },
        "768": {
            "slidesPerView": 2,
            "spaceBetween": 10
        },
        "1200": {
            "slidesPerView": 3,
            "spaceBetween": 10
        }
    }
});


const swiper2 = new Swiper('.swiper2', {
    loop: true,
    autoplay: {
        delay: 2500, 
        disableOnInteraction: false, 
    },
    pagination: {
        el: '.swiper-pagination2',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next2',
        prevEl: '.swiper-button-prev2',
    },
    breakpoints: {
        "320": {
            "slidesPerView": 1,
            "spaceBetween": 40
        },
        "768": {
            "slidesPerView": 3,
            "spaceBetween": 10
        },
        "1200": {
            "slidesPerView": 5,
            "spaceBetween": 10
        }
    }
})