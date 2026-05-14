"use-strct"



document.addEventListener("DOMContentLoaded", () => {

  const hamburger = document.getElementById("hamburger");
  const navWrapper = document.getElementById("navWrapper");
  const dropdownParents = document.querySelectorAll(".has-dropdown");

  // ハンバーガーメニュー
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navWrapper.classList.toggle("active");
  });

  // スマホ時のドロップダウン
  dropdownParents.forEach(item => {

    item.addEventListener("click", (e) => {

      if(window.innerWidth <= 900){

        e.preventDefault();

        item.classList.toggle("active");
      }

    });

  });

});