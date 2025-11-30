const imgs = document.querySelectorAll("img");

const options = {
  root: null,
  rootMargin: "-150px 0px -150px 0px",
  threshold: 0,
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((element) => {
    if (element.isIntersecting === true) {
      element.target.classList.add("addBorder");
      element.target.style.transform = "translateX(-900px);";
    } else if (element.isIntersecting === false) {
      element.target.classList.remove("addBorder");
      element.target.style.transform = "translateX(-50%);";
      element.target.classList.add("backImgimg");
    }
  });
}, options);

imgs.forEach((img) => {
  observer.observe(img);
});
