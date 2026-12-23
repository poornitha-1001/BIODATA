$(function () {
  // Open and close the menu on small screens
  $("#menu").click(function () {
    $("nav").slideToggle();
  });

  // Highlight the current page in the menu
  var page = location.pathname.split("/").pop() || "index.html";
  $('nav a[href="' + page + '"]').addClass("active");

  // Fade in the page content
  $("main").hide().fadeIn(600);
});
