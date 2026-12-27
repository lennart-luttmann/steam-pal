import { navigate, pathMatches } from "../util/url.js";


export class RouterSelectorButton extends HTMLElement {
    constructor() {
        super();
        this.onclick = () => this.activate();
    }

    activate() {
        const path = this.getAttribute("navpath") ?? this.getAttribute("path")
        if (path) navigate(path);
    }

    connectedCallback() {
        if (!(this.parentElement instanceof URLRouterSelector)) {
            console.warn(`Router selector button "${this.outerHTML}" is not a direct child of a url-router-selector.`);
        }

        if (!this.hasAttribute("path")) {
            console.warn(`Router selector button "${this.outerHTML}" has no path attribute.`);
        }

        if (!this.hasAttribute("activeclass")) {
            console.warn(`Router selector button "${this.outerHTML}" has no activeclass attribute.`);
        }
    }
}


export class URLRouterSelector extends HTMLElement {
    
    
    update() {
        
        const windowUrl = new URL(window.location.href);

        let longestPathMatch = -1;
        let applyTarget = null;

        for (const routerButton of this.querySelectorAll("router-selector-button")) {
            if (routerButton.closest("url-router-selector") !== this) continue;

            const routerButtonActiveClass = routerButton.getAttribute("activeclass");
            const path = routerButton.getAttribute("path");
            
            if (!path || !routerButtonActiveClass) continue;

            if (pathMatches(windowUrl.pathname, path) && path.length > longestPathMatch) {
                longestPathMatch = path.length;
                applyTarget = () => routerButton.classList.add(routerButtonActiveClass);
            }
        }

        if (applyTarget) applyTarget()
    }
    

    connectedCallback() {
        this.update();
    }

}

customElements.define("url-router-selector", URLRouterSelector);
customElements.define("router-selector-button", RouterSelectorButton);
