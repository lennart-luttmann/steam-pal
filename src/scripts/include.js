function updatePageInclude(element, path) {
    const frame = document.createElement("iframe");
    frame.src = path;
    frame.style.border = "none";
    frame.style.width = "100%";
    element.replaceChildren(frame);
}

class PageInclude extends HTMLElement {
    connectedCallback() {
        const path = this.getAttribute("path");
        if (!path) {
            console.warn("No HTML loaded for page-include. No src provided.");
            return;
        }

        updatePageInclude(this, path);
    }
}

customElements.define("page-include", PageInclude);
