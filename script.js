document.querySelectorAll('.btfy').forEach(function (el) {

  el.addEventListener('mouseover', function () {
    el.style.left = (Math.random() * 830 + 50) + "px";
    el.style.top  = (Math.random() * 160 + 300) + "px";
 
  })

});

document.querySelectorAll('.foo').forEach(function (el) {

  el.addEventListener('click', function () {
    el.style.left = (Math.random() * 480 + 350) + "px";
    el.style.top  = (Math.random() * 130 + 190) + "px";
 
  })

});