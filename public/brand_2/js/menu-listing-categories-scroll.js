const slider = document.querySelector('.menu-page-categories');
let isDown = false;
let startX;
let scrollLeft;

const links = document.querySelectorAll('a');
links.forEach(element => {element.addEventListener('mousedown',function(e) {
  e.preventDefault();
})
})

console.log(slider);
if(slider) {
  document.addEventListener('mousedown', (e) => {
    isDown = true;
    slider.classList.add('active');
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });
  document.addEventListener('mouseleave', () => {
    isDown = false;
    slider.classList.remove('active');
  });
  document.addEventListener('mouseup', () => {
    isDown = false;
    slider.classList.remove('active');
  });


  document.addEventListener('mousemove', (e) => {
    if(!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1; //scroll-fast
    slider.scrollLeft = scrollLeft - walk;
  });
}