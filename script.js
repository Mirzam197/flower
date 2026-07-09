document.querySelectorAll('.btfy').forEach(function (el) {

  el.addEventListener('mouseover', function () {
    el.style.left = (Math.random() * 400 + 200) + "px";
    el.style.top  = (Math.random() * 400 + 100) + "px";
 
  })

});

document.querySelectorAll('.foo').forEach(function (el) {

  el.addEventListener('click', function () {
    el.style.left = (Math.random() * 490 + 350) + "px";
    el.style.top  = (Math.random() * 95 + 200) + "px";
 
  })

});