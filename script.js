function showMessage() {
    alert("Welcome to Chaithra S Resume and Bio-data Website!");
}

$(document).ready(function() {

    $(".card h2").click(function() {
        $(this).next(".section-content").slideToggle(500);
    });

});