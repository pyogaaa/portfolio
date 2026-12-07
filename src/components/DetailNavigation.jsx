
export function openDetail(type, slug) {
    window.history.pushState(
        {},
        "",
        `#${type}/${slug}`
    );
}

export function closeDetail(type) {
    window.history.pushState(
        {},
        "",
        `#${type}`
    );
}
