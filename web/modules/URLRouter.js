import { pathMatches } from "../util/url.js";

export class RouterPageTarget extends HTMLElement {
    path;
    page;

    connectedCallback() {
        if (!(this.parentElement instanceof UrlRouter)) {
            console.warn(`Router page target "${this.outerHTML}" is not a direct child of a url-router.`);
        }

        if (!this.getAttribute("path")) {
            console.warn(`Router page target "${this.outerHTML}" has no path attribute.`);
        }

        if (!this.getAttribute("page")) {
            console.warn(`Router page target "${this.outerHTML}" has no page attribute.`);
        }
    }
}

export class RouterHTMLTarget extends HTMLElement {
    path

    connectedCallback() {
        if (!(this.parentElement instanceof UrlRouter)) {
            console.warn(`Router HTML target "${this.outerHTML}" is not a direct child of a url-router.`);
        }

        if (!this.getAttribute("path")) {
            console.warn(`Router HTML target "${this.outerHTML}" has no path attribute.`);
        }
    }
}


export class UrlRouter extends HTMLElement {

    /*
     * @param {string} path
     */
    async loadPage(path) {
        try {
            const response = await fetch(path);

            if (!response.ok) {
                console.error(`Failed to load page at "${path}": ${response.statusText}.`);
                this.innerHTML = "";
                return;
            }

            this.innerHTML = await response.text();
        } catch (err) {
            console.error(`Failed to load page at "${path}": ${err}`);
            this.innerHTML = "<p>Failed to load page.</p>";
        }
    }

    update() {
        const windowUrl = new URL(window.location.href);

        let longestPathMatch = -1;
        let applyTarget = null;

        for (const pageTarget of this.querySelectorAll(":scope > router-page-target")) {
            const path = pageTarget.getAttribute("path");
            const page = pageTarget.getAttribute("page");
            if (!path || !page) continue;
            if (pathMatches(windowUrl.pathname, path) && path.length > longestPathMatch) {
                longestPathMatch = path.length;
                applyTarget = () => this.loadPage(page)
            }
        }

        for (const htmlTarget of this.querySelectorAll(":scope > router-html-target")) {
            const path = htmlTarget.getAttribute("path");
            const htmlPropagate = htmlTarget.innerHTML;
            if (!path) continue;
            if (pathMatches(windowUrl.pathname, path) && path.length > longestPathMatch) {
                longestPathMatch = path.length;
                applyTarget = () => this.innerHTML = htmlPropagate;
            }
        }

        if (applyTarget) applyTarget();
    }

    connectedCallback() {
        this.update();
    }
}

customElements.define("url-router", UrlRouter);
customElements.define("router-page-target", RouterPageTarget);
customElements.define("router-html-target", RouterHTMLTarget);
