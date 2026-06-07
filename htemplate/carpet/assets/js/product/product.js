$(document).ready(function () {
Fancybox.bind("[data-fancybox]", {
});




function setupDropdown(selector){
    const dropdown = document.querySelector(selector);
    const btn = dropdown.querySelector(".dropdown-btn");
    const list = dropdown.querySelector(".dropdown-list");
  
    btn.addEventListener("click", () => {
      dropdown.classList.toggle("open");
      list.style.maxHeight = dropdown.classList.contains("open") ? "300px" : "0";
    });
  
    dropdown.querySelectorAll("li").forEach(li=>{
      li.addEventListener("click", ()=>{
        btn.textContent = li.textContent.trim();
        dropdown.classList.remove("open");
        list.style.maxHeight = "0";
      });
    });
  
    document.addEventListener("click", e=>{
      if(!dropdown.contains(e.target)){
        dropdown.classList.remove("open");
        list.style.maxHeight = "0";
      }
    });
  }
  
  setupDropdown(".color-dropdown");
  setupDropdown(".size-dropdown");


$('.slider.owl-carousel').owlCarousel({
    loop:true,
    margin:50,
    rtl:true,
    autoplay:true,
    autoplayTimeout:4000,
    autoplayHoverPause:true,
    smartSpeed: 1000,
    center:false,     
    responsive:{
        0:{
            items:1,
            dots:true,
            nav:false,
            stagePadding:8  
        },
        600:{
            items:2,
            stagePadding:8  
        },
        1000:{
            items:4,
            dots:false,
            nav:true,
            stagePadding:10 
        }
    }
});
document.querySelectorAll('a[href="#"]').forEach(a => {
  a.addEventListener('click', e => e.preventDefault());
});








/*basket*/
$( document ).ready(function() {

        
  $('.increase').click(function () {
      let $input = $(this).siblings('.quantity');
      let val = parseInt($input.val());
      $input.val(val + 1);
  });

  $('.decrease').click(function () {
      let $input = $(this).siblings('.quantity');
      let val = parseInt($input.val());
      if (val > 1) {
          $input.val(val - 1);
      }
  });
  /*basket*/

});



});





