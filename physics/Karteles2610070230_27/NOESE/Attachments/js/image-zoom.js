// Click an image on a slide to show it enlarged; click again or press any key to close.
// Styles: .image-zoom-overlay in the slide theme CSS.
(function () {
    var overlay = null;

    function close() {
        if (!overlay) return;
        overlay.remove();
        overlay = null;
    }

    function open(src, alt) {
        close();
        overlay = document.createElement('div');
        overlay.className = 'image-zoom-overlay';
        var img = document.createElement('img');
        img.src = src;
        img.alt = alt || '';
        overlay.appendChild(img);
        overlay.addEventListener('click', function (e) {
            e.stopPropagation();
            close();
        });
        document.body.appendChild(overlay);
    }

    document.addEventListener('click', function (e) {
        var img = e.target.closest && e.target.closest('.reveal .slides img');
        if (!img || overlay) return;
        e.preventDefault();
        e.stopPropagation();
        open(img.currentSrc || img.src, img.alt);
    }, true);

    // While the image is open, a key press only closes it (it does not change slide).
    document.addEventListener('keydown', function (e) {
        if (!overlay) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        close();
    }, true);
})();
