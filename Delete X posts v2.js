/*
  X Posts Deleter v2
  ----------------------------------------------------
  • Clicks the three-dot "More" menu on each post, selects "Delete", confirms, and then moves to the next post.
  • Scrolls the page to load more posts.
  • Show progress in the console.
  • Prints a simple statistics report at the end.

  IMPORTANT:
    • Use on your own account only.
    • Back-up any posts that you might want later.
    • X may temporarily block further actions if you run it too fast.
*/

(async function () {
  'use strict';
  console.log('X Posts Deleter v2 started');

  const CONFIG = {
    MENU_TIMEOUT: 3000,
    CONFIRM_TIMEOUT: 3000,
    DELAY_BETWEEN_POSTS: 2500,
    DELAY_BETWEEN_ACTIONS: 1000,
    SCROLL_DELAY: 2500,
    MAX_IDLE_SCROLLS: 5,
  };

  const stats = { deleted: 0, skipped: 0, errors: 0 };
  const processed = new WeakSet();
  const delay = ms => new Promise(res => setTimeout(res, ms));
  const DELETE_RE = /^\s*(delete|削除)\s*$/i;

  function click(el) {
    el.dispatchEvent(new MouseEvent('click', { view: window, bubbles: true, cancelable: true, buttons: 1 }));
  }

  async function waitFor(fn, timeout) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      const result = fn();
      if (result) return result;
      await delay(CONFIG.DELAY_BETWEEN_ACTIONS);
    }
    return null;
  }

  function closeMenu() {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }));
  }

  // The post's "more" button is the one that opens a menu
  function findCaret(article) {
    return Array.from(article.querySelectorAll('button[aria-haspopup="menu"], button[aria-haspopup="true"]'))[0] || null;
  }

  // Find the delete confirmation button inside the open dialog
  function findConfirm() {
    const dialogs = Array.from(document.querySelectorAll('[role="dialog"]'));
    for (const dialog of dialogs) {
      const buttons = Array.from(dialog.querySelectorAll('button, [role="button"]'));
      const btn = buttons.find(b => DELETE_RE.test(b.textContent.trim()));
      if (btn) return btn;
    }
    return null;
  }

  async function deleteOne(article) {
    const caret = findCaret(article);
    if (!caret) return false;

    click(caret);
    const menu = await waitFor(() => document.querySelector('[role="menu"]'), CONFIG.MENU_TIMEOUT);
    if (!menu) return false;

    const items = Array.from(menu.querySelectorAll('[role="menuitem"]'));
    const deleteItem = items.find(item => DELETE_RE.test(item.textContent.trim()));
    if (!deleteItem) {
      closeMenu();   // reposts, or posts by other accounts
      await delay(CONFIG.DELAY_BETWEEN_ACTIONS);
      return false;
    }

    click(deleteItem);
    const confirm = await waitFor(findConfirm, CONFIG.CONFIRM_TIMEOUT);
    if (!confirm) {
      closeMenu();
      return false;
    }

    click(confirm);
    await delay(CONFIG.DELAY_BETWEEN_POSTS);
    return true;
  }

  async function run() {
    let idleScrolls = 0;

    while (idleScrolls < CONFIG.MAX_IDLE_SCROLLS) {
      const articles = Array.from(document.querySelectorAll('article[role="article"], div[role="article"]'))
        .filter(a => !processed.has(a));

      if (articles.length === 0) {
        window.scrollTo(0, document.body.scrollHeight);
        await delay(CONFIG.SCROLL_DELAY);
        idleScrolls++;
        continue;
      }

      idleScrolls = 0;

      for (const article of articles) {
        processed.add(article);
        try {
          const deleted = await deleteOne(article);
          if (deleted) {
            stats.deleted++;
            console.log(`[SUCCESS] Deleted. Total: ${stats.deleted}.`);
          } else {
            stats.skipped++;
          }
        } catch (e) {
          stats.errors++;
          console.warn('Error:', e);
        }
      }
    }

    console.log(`Finished. Deleted: ${stats.deleted}. Skipped: ${stats.skipped}. Errors: ${stats.errors}.`);
  }

  await run();
})();
