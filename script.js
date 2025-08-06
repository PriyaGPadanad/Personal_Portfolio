
// for Typewriter effect

const texts = [
    "DEVELOPER",
    "PROGRAMMER",
    "SOFTWARE TRAINEE"
]

let speed = 100;

const textElements = document.querySelector(".typewriter-text")

let textIndex = 0;
let charcterIndex = 0;

function typeWriter() {
    if(charcterIndex < texts[textIndex].length){
        textElements.innerHTML += texts[textIndex].charAt(charcterIndex);
        charcterIndex++;
        setTimeout(typeWriter, speed); 
    }
    else{
        setTimeout(eraseText, 1000)
    }
}

function eraseText() {
    if(textElements.innerHTML.length > 0){
        textElements.innerHTML = textElements.innerHTML.slice(0,-1)
        setTimeout(eraseText, 50)
    }
    else{
        textIndex = (textIndex + 1) % texts.length;
        charcterIndex = 0;
        setTimeout(typeWriter,500)
    }
}

window.onload = typeWriter;

// Smooth scroll for "Hire Me" button
document.addEventListener("DOMContentLoaded", function () {
    const hireMeBtn = document.getElementById("hire-me");
    hireMeBtn.addEventListener("click", function () {
        const contactSection = document.getElementById("contact");
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Handle hamburger dropdown link clicks
document.querySelectorAll('.dropdown-link').forEach(link => {
  link.addEventListener('click', function (event) {
    event.preventDefault(); // Prevent default anchor jump
    const targetId = this.getAttribute('href').substring(1); // Remove '#' from href
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });

      // Close the dropdown menu
      const navbar = document.querySelector(".dropdown");
      navbar.style.transform = 'translateY(-500px)';
    }
  });
});
