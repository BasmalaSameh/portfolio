const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle menu
menuToggle.addEventListener('click', (e) => {
    e.stopPropagation(); // يمنع أي click على document يوقف المينيو
    navMenu.classList.toggle('active');

    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Close menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Close menu when clicking outside (document)
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active')) {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }
});

let form = document.getElementById("contactForm");
form.addEventListener("submit", function(e) {
    e.preventDefault();
    // inputs
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();
    // error places
    let n = document.getElementById("n");
    let eMsg = document.getElementById("e");
    let s = document.getElementById("s");
    let m = document.getElementById("m");
    // reset
    n.innerText = "";
    eMsg.innerText = "";
    s.innerText = "";
    m.innerText = "";
    let valid = true;
    // Name
    if(name === "") {
        n.innerText = "Name is required";
        valid = false;
    }
    // Email
    if(email === "") {
        eMsg.innerText = "Email is required";
        valid = false;
    } else if(!/^\S+@\S+\.\S+$/.test(email)) { // regex أفضل من includes
        eMsg.innerText = "Enter a valid email";
        valid = false;
    }
    // Subject
    if(subject === "") {
        s.innerText = "Subject is required";
        valid = false;
    }
    // Message
    if(message === "") {
        m.innerText = "Message is required";
        valid = false;
    }
    if(valid) {
        alert("Message sent successfully 🚀");
        form.reset();
    }
});


