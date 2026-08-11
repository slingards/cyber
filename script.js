document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
});


/* V5 hero terminal animation */
(function () {
  const terminal = document.getElementById("heroTerminalText");
  if (!terminal) return;

  const messages = [
    "initializing secure case environment...",
    "mapping available evidence signals...",
    "organizing transaction relationships...",
    "checking investigative data points...",
    "building structured case timeline...",
    "analysis channel ready..."
  ];

  let index = 0;
  let position = 0;
  let deleting = false;

  function type() {
    const message = messages[index];

    if (!deleting) {
      terminal.textContent = message.slice(0, position + 1);
      position++;

      if (position >= message.length) {
        deleting = true;
        setTimeout(type, 1600);
        return;
      }

      setTimeout(type, 30);
      return;
    }

    position--;
    terminal.textContent = message.slice(0, position);

    if (position <= 0) {
      deleting = false;
      index = (index + 1) % messages.length;
      setTimeout(type, 250);
      return;
    }

    setTimeout(type, 16);
  }

  type();
})();

/* V5 subtle command-display parallax */
(function () {
  const display = document.querySelector(".hero-command-display");

  if (!display || window.matchMedia("(pointer: coarse)").matches) return;

  let frame;

  display.addEventListener("mousemove", function (event) {
    const rect = display.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    cancelAnimationFrame(frame);

    frame = requestAnimationFrame(function () {
      display.style.setProperty("--mouse-x", (x * 8) + "px");
      display.style.setProperty("--mouse-y", (y * 8) + "px");
    });
  });

  display.addEventListener("mouseleave", function () {
    display.style.setProperty("--mouse-x", "0px");
    display.style.setProperty("--mouse-y", "0px");
  });
})();
