const preview = document.createElement('dialog');
preview.setAttribute('aria-label', '画像の拡大表示');
preview.style.cssText = 'position:fixed;inset:0;margin:auto;width:fit-content;height:fit-content;max-width:94vw;max-height:94dvh;padding:12px;border:0;border-radius:12px;background:#fffefa;color:#21364b;box-shadow:0 0 0 100vmax #152536bb';
preview.innerHTML = '<form method="dialog" style="text-align:right;margin-bottom:8px"><button style="padding:8px 18px;border:0;border-radius:24px;background:#ffe499;color:inherit;cursor:pointer" autofocus>閉じる ×</button></form><img style="display:block;max-width:calc(94vw - 24px);max-height:calc(94dvh - 80px);width:auto;height:auto;object-fit:contain" alt="">';
document.body.append(preview);

const image = preview.querySelector('img');
let opener;
preview.addEventListener('click', event => {
  if (event.target === preview) preview.close();
});
preview.addEventListener('close', () => {
  image.removeAttribute('src');
  opener?.focus({ preventScroll: true });
});
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href]');
  if (!link || link.hasAttribute('download')) return;
  const url = new URL(link.href);
  if (url.origin !== location.origin || !/\.(png|jpe?g|webp|gif)$/i.test(url.pathname)) return;
  event.preventDefault();
  opener = link;
  image.alt = link.querySelector('img')?.alt || link.textContent.trim() || '作品画像';
  image.src = url.href;
  preview.showModal();
});
