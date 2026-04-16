$(document).ready(function() {
    // Hover and touch events for the first element
    $(".one").hover(
        function() {
            $(".mOne").attr("id", "modal").fadeIn(400);
        },
        function() {
            $(".mOne").removeAttr("id").fadeOut(400);
        }
    ).on("touchstart", function() {
        $(".mOne").attr("id", "modal").fadeIn(400);
    }).on("touchend", function() {
        $(".mOne").removeAttr("id").fadeOut(400);
    });

    // Hover and touch events for the second element
    $(".two").hover(
        function() {
            $(".mTwo").attr("id", "modal").fadeIn(400);
        },
        function() {
            $(".mTwo").removeAttr("id").fadeOut(400);
        }
    ).on("touchstart", function() {
        $(".mTwo").attr("id", "modal").fadeIn(400);
    }).on("touchend", function() {
        $(".mTwo").removeAttr("id").fadeOut(400);
    });

    // Hover and touch events for the third element
    $(".three").hover(
        function() {
            $(".mThree").attr("id", "modal").fadeIn(400);
        },
        function() {
            $(".mThree").removeAttr("id").fadeOut(400);
        }
    ).on("touchstart", function() {
        $(".mThree").attr("id", "modal").fadeIn(400);
    }).on("touchend", function() {
        $(".mThree").removeAttr("id").fadeOut(400);
    });
});
