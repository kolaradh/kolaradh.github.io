// ===== Login Page JavaScript =====

let attempts = 0;

$(document).on("click", "#login-btn", function (e) {
    e.preventDefault();
    checkCredentials();
});

function checkCredentials() {

    let data_d = {
        email: $("#email").val(),
        password: $("#password").val(),
        next: $("#next").val()
    };

    $.ajax({
        url: "/processlogin",
        type: "POST",
        data: data_d,

        success: function (returned_data) {
            const result = JSON.parse(returned_data);

            if (result.success === 1) {
                window.location.href = data_d.next || "/home";
            } else {
                attempts++;
                $("#error-box").text(
                    "Invalid credentials (attempts: " + attempts + ")"
                );
            }
        },

        error: function () {
            $("#error-box").text("Server error. Try again later.");
        }
    });
}
