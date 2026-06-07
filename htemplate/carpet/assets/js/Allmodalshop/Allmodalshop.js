// -------------------
// 1. آکاردئون با بستن خودکار
// -------------------

document.querySelectorAll('.accordion-header').forEach(h => {
    h.addEventListener('click', () => {
      const item = h.closest('.accordion-item');
      const panel = item.querySelector('.accordion-panel');
      const expanded = h.getAttribute("aria-expanded") === "true";
  
      // بستن تمام آیتم‌ها به جز مورد فعلی
      document.querySelectorAll('.accordion-item').forEach(other => {
        if(other !== item){
          other.classList.remove('is-open');
          other.querySelector('.accordion-header').setAttribute('aria-expanded','false');
          other.querySelector('.accordion-panel').style.maxHeight = '0px';
        }
      });
  
      if(expanded){
        h.setAttribute("aria-expanded","false");
        item.classList.remove("is-open");
        panel.style.maxHeight="0px";
      } else {
        h.setAttribute("aria-expanded","true");
        item.classList.add("is-open");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });
  
  // -------------------
  // 2. باز کردن پیش‌فرض دسته‌بندی محصولات هنگام بارگذاری
  // -------------------
  window.addEventListener('DOMContentLoaded', () => {
    const defaultItem = document.getElementById('default-open');
    defaultItem.classList.add('is-open');
    const header = defaultItem.querySelector('.accordion-header');
    header.setAttribute('aria-expanded','true');
    const panel = defaultItem.querySelector('.accordion-panel');
    panel.style.maxHeight = panel.scrollHeight + 'px';
  });

  
  // -------------------
