const shareContent = document.querySelector('.share_content');

const shareButton = document.querySelector('.share_btn');

const profileInfo = document.querySelector('.card_profile_info');

shareButton.addEventListener("click", (e) => {

    e.stopPropagation();

    const isActive = shareContent.classList.toggle("active");

    shareButton.classList.toggle("active");

    if (window.innerWidth <= 1180) {

        if (isActive) {

            profileInfo.classList.add("hidden");

        } else {

            profileInfo.classList.remove("hidden");

        }

    }

});

document.addEventListener("click", (e) => {

    if (!shareButton.contains(e.target) && !shareContent.contains(e.target)) {

        shareButton.classList.remove("active");

        shareContent.classList.remove("active");

        profileInfo.classList.remove("hidden");

    }

});