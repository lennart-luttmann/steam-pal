async function updatePageInclude(element, path) {
    const response = await fetch(path);

    if (!response.ok) {
        console.error(`Failed to load page at "${path}": ${response.error}.`);
        element.innerHTML = "<p>Failed to load page.</p>";
        return;
    }

    response
        .text()
        .then((_text) => {
            element.innerHTML = _text;
        })
        .catch((err) => {
            console.error(`Failed to load page at "${path}": ${err}`);
            element.innerHTML = "<p>Failed to load page.</p>";
        });
}

class PageInclude extends HTMLElement {
    connectedCallback() {
        const path = this.getAttribute("path");

        if (!path) {
            console.warn(`page-include provides no "path" attribute.`);
            return;
        }
        updatePageInclude(this, path);
    }
}

customElements.define("page-include", PageInclude);
