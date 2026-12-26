
export function navigate(target) {
    window.location.href = target;
}

// Inline event handlers can only see globals, not module exports.
window.navigate = navigate;
