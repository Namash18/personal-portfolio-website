document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name == "" || email == "" || message == "") {
        alert("Please fill all the fields");
    }
    else {
        alert("Thank you " + name + " for contacting me!");
        document.getElementById("contactForm").reset();
    }

});


// Show More and Hide Feature

function showMore() {

    let info = document.getElementById("moreInfo");

    if (info.style.display == "none") {
        info.style.display = "block";
    }
    else {
        info.style.display = "none";
    }

}

