const shareContent = document.querySelector('.share_content');

const shareButton = document.querySelector('.share_btn');

shareButton.addEventListener("click", (e) => {

    e.stopPropagation();

    shareContent.classList.toggle("active");

    shareButton.classList.toggle("active");

});

document.addEventListener("click", (e) => {

    if (!shareButton.contains(e.target) && !shareContent.contains(e.target)) {

        shareButton.classList.remove("active");

        shareContent.classList.remove("active");

    }

});