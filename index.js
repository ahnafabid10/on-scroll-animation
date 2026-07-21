const sections = document.querySelectorAll('.scroll-section');

function updateZoom() {
  const scrollY = window.scrollY;
  const vh = window.innerHeight;

  sections.forEach((section, index) => {
    const images = section.querySelectorAll('img');
    const sectionStart = index * vh;
    const sectionEnd = (index + 1) * vh;

    let progress = 0;

    if (scrollY > sectionStart && scrollY < sectionEnd) {
      progress = (scrollY - sectionStart) / vh;
    } else if (scrollY >= sectionEnd) {
      progress = 1;
    }

    // Zoom in up to 10% when scrolling down, zoom out when scrolling up
    const scale = 1 + progress * 0.1;

    images.forEach((img) => {
      img.style.transform = `scale(${scale})`;
    });
  });
}

window.addEventListener('scroll', updateZoom);
window.addEventListener('resize', updateZoom);

// Initial call
updateZoom();
