// Reveal on scroll
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});


const workItems = document.querySelectorAll(".work-item");
const video = document.getElementById("previewVideo");

workItems.forEach(item => {
  item.addEventListener("mouseenter", () => {

    workItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");

    const newVideo = item.dataset.video;

    video.style.opacity = 0;

    setTimeout(() => {
      video.querySelector("source").src = newVideo;
      video.load();
      video.style.opacity = 1;
    }, 300);
  });
});

