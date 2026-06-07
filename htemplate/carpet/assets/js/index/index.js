$(document).ready(function () {
  const images = [
    "htemplate/carpet/assets/image/index/blue-carpet.png",
    "htemplate/carpet/assets/image/index/gray-carpet.png",
    "htemplate/carpet/assets/image/index/red-carpet.png"
  ];

  const contents = [
    { title: "زیبایی خانه با فرش زمرد", text: "  در فرش زمرد شما می‌توانید جدیدترین مدل‌های فرش ماشینی و دستباف  را با بهترین قیمت بازار خریداری کنید.تمامی محصولات با ضمانت اصالت و کیفیت عرضه می‌شوند و امکان ارسال سریع به سراسر کشور وجود دارد تا خریدی آسان، مطمئن و لذت‌بخش تجربه کنید." },
    { title: "خرید اینترنتی فرش اصل ایرانی", text: "با فرش زمرد دیگر نیازی به صرف زمان طولانی در بازار برای خرید فرش ندارید. شما می‌توانید به صورت آنلاین، از بین صدها مدل فرش دستباف و ماشینی، انتخابی مناسب داشته باشید. تمامی محصولات با ضمانت اصالت و کیفیت ارائه می‌شوند." },
    { title: "فرش دستباف و ماشینی با بهترین قیمت", text: "در فروشگاه اینترنتی فرش زمرد می‌توانید جدیدترین و متنوع‌ترین مدل‌های فرش ماشینی و دستباف را با قیمتی منصفانه و کیفیتی ممتاز خریداری کنید. از طرح‌های کلاسیک ایرانی تا طرح‌های مدرن و مینیمال، همه در یک مجموعه گردآوری شده‌اند." }
  ];

  let index = 0;
  const imgEl = document.getElementById("slideImage");
  const contentEl = document.getElementById("slideContent");
  const titleEl = contentEl.querySelector("h1");
  const textEl = contentEl.querySelector("p");


  function changeSlide() {
    imgEl.classList.remove("zoom-in");
    contentEl.classList.remove("zoom-in");
    imgEl.classList.add("zoom-out");
    contentEl.classList.add("zoom-out");

    setTimeout(() => {
      index = (index + 1) % images.length;

      const newImg = new Image();
      newImg.src = images[index];
      newImg.onload = () => {
        imgEl.src = newImg.src;

        titleEl.textContent = contents[index].title;
        textEl.textContent = contents[index].text;

        imgEl.classList.remove("zoom-out");
        contentEl.classList.remove("zoom-out");
        imgEl.classList.add("zoom-in");
        contentEl.classList.add("zoom-in");
      };
    }, 400);
  }

  window.addEventListener("load", () => {
    setTimeout(() => {
      imgEl.classList.remove("zoom-out");
      contentEl.classList.remove("zoom-out");
      imgEl.classList.add("zoom-in");
      contentEl.classList.add("zoom-in");
    }, 200);
  });
  
  setInterval(changeSlide, 5000);
  $('.slider.owl-carousel').owlCarousel({
    loop:true,
    margin:50,
    rtl:true,
    autoplay:true,
    autoplayTimeout:4000,
    autoplayHoverPause:true,
    smartSpeed: 1000,
    center:false,     
    stagePadding:10,    
    responsive:{
        0:{
            items:1,
            dots:true,
            nav:false
        },
        600:{
            items:2
        },
        1024:{
            items:3,  
            dots:false,
            nav:true,
            margin:25
        },
        1440:{
          items:4,  
          dots:false,
          nav:true
      }
    }
  });


  if ($(".video_slider").length) {
    const $slider = $(".video_slider.owl-carousel");
    $slider.owlCarousel({
      rtl: true,
      loop: false,
      autoplay: true,
      dots: true,
      autoplayTimeout: 4000,
      autoplayHoverPause: true,
      smartSpeed: 600,
      margin: 10,
      lazyLoad: true,
      autoplayHoverPause: true,
      responsive: {
        0: {
          items: 1,
        },
        768: {
          items: 2,
        },
        1024: {
          items: 3,
        },
        1280: {
          items: 4,
        },
      },
    });
    $slider.on("changed.owl.carousel", function (event) {
      const totalItems = event.item.count;
      const currentIndex = event.item.index;

      if (currentIndex + event.page.size >= totalItems) {
        setTimeout(() => {
          $slider.trigger("to.owl.carousel", [0, 600]);
        }, 3500);
      }
    });
  }

  // video

  $("a.change_video").click(function (e) {
    e.preventDefault();
    var newVideo = $(this).data("src-video");
    var newIframe = $(this).data("src-iframe");
    var newTitle = $(this).data("title");

    if (newVideo) {
      // Ų§ŚÆŲ± Ł„ŪŁ†Ś© Ł…Ų³ŲŖŁ‚ŪŁ… ŁŪŲÆŲ¦Ł ŁŲ¬ŁŲÆ ŲÆŲ§Ų´ŲŖ
      $("#video-frame").show().find("source").attr("src", newVideo);
      $("#video-frame")[0].load();
      $("#video-frame")[0].play();
      $("#video-iframe").hide();
    } else if (newIframe) {
      // fallback ŲØŲ±Ų§Ū ŁŪŲÆŲ¦ŁŁ‡Ų§Ū embed
      $("#video-frame").hide();
      $("#video-iframe").attr("src", newIframe).show();
    }

    $(".video-title").text(newTitle);

    $("html, body").animate(
      {
        scrollTop: $("#video-frame").offset().top,
      },
      100
    );
  });

  // video

  const storyItems = document.querySelectorAll(".story-item");
  const modal = document.getElementById("storyModal");
  const storyVideo = document.getElementById("storyVideo");
  const closeModal = document.getElementById("closeModal");
  const progressContainer = document.getElementById("progressContainer");

  const prevBtn = document.getElementById("prevStory");
  const nextBtn = document.getElementById("nextStory");

  let currentIndex = 0;
  let progressBars = [];

  // ŲŖŲ§ŲØŲ¹ Ł¾Ų®Ų´ Ų§Ų³ŲŖŁŲ±Ū
  function playStory(index) {
    if (index < 0 || index >= storyItems.length) {
      closeStory();
      return;
    }
    currentIndex = index;
    const videoSrc = storyItems[index].getAttribute("data-video");
    storyVideo.src = videoSrc;
    modal.classList.remove("hidden");
    storyVideo.style.opacity = "0";

    // ŲÆŲ±Ų®ŁŲ§Ų³ŲŖ ŁŁŁ„ā€Ų§Ų³Ś©Ų±ŪŁ†
    if (modal.requestFullscreen) modal.requestFullscreen();
    else if (modal.webkitRequestFullscreen) modal.webkitRequestFullscreen();
    else if (modal.msRequestFullscreen) modal.msRequestFullscreen();

    // Ų³Ų§Ų®ŲŖ progress bar
    progressContainer.innerHTML = "";
    progressBars = [];
    storyItems.forEach((_, i) => {
      const bar = document.createElement("div");
      bar.className = "progress";
      const fill = document.createElement("div");
      fill.className = "progress-fill";
      if (i < index) fill.style.width = "100%";
      bar.appendChild(fill);
      progressContainer.appendChild(bar);
      progressBars.push(fill);
    });

    storyVideo.addEventListener(
      "loadeddata",
      () => {
        storyVideo.play();
        setTimeout(() => (storyVideo.style.opacity = "1"), 100);

        const duration = storyVideo.duration * 1000;
        progressBars[index].style.transitionDuration = `${duration}ms`;
        progressBars[index].style.width = "100%";
      },
      { once: true }
    );
  }

  // Ś©Ł„ŪŚ© Ų±ŁŪ Ų§Ų³ŲŖŁŲ±Ūā€Ł‡Ų§
  storyItems.forEach((item, index) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      playStory(index);
    });
  });

  // Ų§ŲŖŁ…Ų§Ł… ŁŪŲÆŲ¦Ł ā†’ Ų§Ų³ŲŖŁŲ±Ū ŲØŲ¹ŲÆŪ
  storyVideo.addEventListener("ended", () => {
    playStory(currentIndex + 1);
  });

  // ŲÆŚ©Ł…Ł‡ā€Ł‡Ų§
  nextBtn.addEventListener("click", () => {
    playStory(currentIndex + 1);
  });
  prevBtn.addEventListener("click", () => {
    playStory(currentIndex - 1);
  });

  // ŲØŲ³ŲŖŁ†
  function closeStory() {
    storyVideo.pause();
    storyVideo.currentTime = 0;
    modal.classList.add("hidden");
    storyVideo.style.opacity = "0";

    // Ų®Ų±ŁŲ¬ Ų§Ų² ŁŁŁ„ā€Ų§Ų³Ś©Ų±ŪŁ†
    if (document.fullscreenElement) document.exitFullscreen();
  }
  closeModal.addEventListener("click", closeStory);
});
  