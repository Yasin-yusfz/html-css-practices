const navToggleIcon = document.querySelector('.nav__toggle-icon');
const menu = document.querySelector('.nav__menu');
const cover = document.querySelector('.cover');

// بخش اول: بدون هیچ تغییری نسبت به کد ارسالی شما
navToggleIcon.addEventListener('click', function () {
    this.classList.toggle('nav__toggle-icon--open');
    menu.classList.toggle('menu--open');
    cover.classList.toggle('cover--show');
});

// بخش دوم: قابلیت رزومه (اضافه شده بر اساس عکس و توضیحات شما)
const resumeListItems = document.querySelectorAll('.Resume__list-item');

resumeListItems.forEach(resumeListItem => {
    resumeListItem.addEventListener('click', function () {
        
        // حذف کلاس اکتیو از آیتم و محتوای قبلی
        document.querySelector('.Resume__list-item--active').classList.remove('Resume__list-item--active');
        document.querySelector('.Resume-content--show').classList.remove('Resume-content--show');

        // اضافه کردن کلاس اکتیو به آیتم فعلی
        this.classList.add('Resume__list-item--active');

        // نمایش محتوای مرتبط بر اساس data-content-id
        let contentId = this.getAttribute('data-content-id');
        document.querySelector(contentId).classList.add('Resume-content--show');
    });
});


const portfolioListItems = document.querySelectorAll('.Portfolio-list__item')
portfolioListItems.forEach(portfolioListItem => {
    portfolioListItem.addEventListener('click', function () {
        
        document.querySelector('.Portfolio-list__item--active').classList.remove('Portfolio-list__item--active');
        document.querySelector('.Portfolio-content--show').classList.remove('Portfolio-content--show')

        // اضافه کردن کلاس اکتیو به آیتم فعلی
        this.classList.add('Portfolio-list__item--active');

        let contentId = this.getAttribute('data-content-id');
        document.querySelector(contentId).classList.add('Portfolio-content--show')
    });
});





