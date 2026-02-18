// EmailJS initialize
(function() {
    emailjs.init("PKQJODCJyxd1vTvgX"); 
})();

const form = document.getElementById("rsvpForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = form.querySelector('input[name="name"]').value;
    const attendance = form.querySelector('input[name="attendance"]:checked');
    const guests = form.querySelector('input[name="number"]').value;

    if (!attendance) {
        alert("Խնդրում ենք ընտրել ներկայության տարբերակը");
        return;
    }

    const templateParams = {
        from_name: name,
        attendance: attendance.value === "yes" ? "Կգանք" : "Չեն կարող գալ",
        guests: guests
    };

    emailjs.send("service_4pwrg3q", "template_m6tvg93", templateParams)
        .then(function() {
            alert("Շնորհակալություն 🤍 Ձեր պատասխանը ուղարկված է");
            form.reset();
        }, function(error) {
            alert("Սխալ առաջացավ։ Փորձեք կրկին");
            console.log(error);
        });
});
