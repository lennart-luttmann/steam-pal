
export function pathMatches(pathname, path) {
    path = path.replace(/\/+$/, "");
    return pathname === path || pathname.startsWith(`${path}/`);
}

export function navigate(target) {
    window.location.href = target;
}
