 /*reedmore*/
 $(".introduction-wrapper").each(function () {
  const wrapper = $(this);
  const myDiv = wrapper.find(".introduction");
  const button = wrapper.find(".introduction-span");
  const viewLessBtn = wrapper.find(".view-less");
  const svgIcon = wrapper.find(".introduction-shop-svg");

  const defaultHeight = myDiv.attr("data-height");
  myDiv.css("height", defaultHeight);

  button.on("click", function () {
    myDiv.addClass("add-class-introduction");
    button.addClass("add-class-introduction-span");
    viewLessBtn.addClass("add-class-view-less");
    svgIcon.addClass("add-class-introduction-shop-svg");
  });

  viewLessBtn.on("click", function () {
    myDiv.removeClass("add-class-introduction");
    button.removeClass("add-class-introduction-span");
    viewLessBtn.removeClass("add-class-view-less");
    svgIcon.removeClass("add-class-introduction-shop-svg");
  });
});

/*reedmore*/

$(".h_animation").each(function () {
  $(this)
    .find(".use_animation")
    .each(function (index) {
      let delay = (index + 1) * 0.1;
      $(this).css("animation-delay", delay + "s");
    });
});




  // /*tab_end*/
$("body").on("click", 'a[data-toggle="tab"]', function (key, el) {
  // Set active tab nav
  $(this)
    .closest(".nav-tabs")
    .find('a[data-toggle="tab"]')
    .removeClass("active");
  $(this).addClass("active");
  let elementId = $(this).attr("data-target");
  $(elementId)
    .closest(".tab-content")
    .find(".tab-content__pane")
    .removeClass("show");
  $(elementId).addClass("show");
});

// /*tab_end*/

var Accordion = function (el, multiple) {
  this.el = el;
  this.multiple = multiple || false;

  var dropdownlink = this.el.find(".dropdownlink");


  var firstItem = this.el.find(".dropdownlink").first();
  firstItem.next(".submenuItems").slideDown().parent().addClass("open");

  dropdownlink.on("click", { el: this.el, multiple: this.multiple }, this.dropdown);
};

Accordion.prototype.dropdown = function (e) {
  var $el = e.data.el,
      $this = $(this),
      $next = $this.next(".submenuItems");

  if (!e.data.multiple && !$this.parent().hasClass("open")) {
      $el.find(".submenuItems").slideUp().parent().removeClass("open");
  }

  $next.stop(true, true).slideToggle();
  $this.parent().toggleClass("open");
};


$(".accordion-menu").each(function () {
  new Accordion($(this), false); 
});