// console.log('hey')

const primaryNav = document.querySelector('.primary-navigation');
const navToggleBtn = document.querySelector('.nav-bar-toggle-btn');
const backDrop = document.querySelector('.backdrop');

navToggleBtn.addEventListener('click',()=>{
    const visibility = primaryNav.getAttribute('data-visible');

    if (visibility === 'false'){
        primaryNav.setAttribute('data-visible',true);
        navToggleBtn.setAttribute('aria-expanded',true);
        backDrop.setAttribute('aria-expanded',true)

    }else if(visibility === 'true'){
        primaryNav.setAttribute('data-visible',false);
        navToggleBtn.setAttribute('aria-expanded',false);
        backDrop.setAttribute('aria-expanded',false);

    }

});