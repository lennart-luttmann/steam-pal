const title = document.getElementById("find-page-title");

const change_to_for_me = () => {
    title.textContent = "Search filter based on your interests";
};

const change_to_something_new = () => {
    title.textContent = "Something out of your comfort zone";
};

const change_to_surprise_me = () => {
    title.textContent = "TO BE IMPLEMENTED: different layout";
};

document.getElementById("header-btn-for-me").addEventListener("click", change_to_for_me);
document.getElementById("header-btn-something-new").addEventListener("click", change_to_something_new);
document.getElementById("header-btn-surprise-me").addEventListener("click", change_to_surprise_me);