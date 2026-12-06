// Small-screen navigation for genuine list/detail workspaces. Desktop retains
// simultaneous panes; switching views never destroys content or restarts requests.
(() => {
  function show(rootID, view, focusID) {
    const root = document.getElementById(rootID);
    if (!root) return false;
    const buttons = [...root.querySelectorAll('[data-pane-target]')];
    if (!buttons.some(button => button.dataset.paneTarget === view)) return false;
    root.dataset.pane = view;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.paneTarget === view));
    if (focusID) {
      const target = document.getElementById(focusID);
      const selected = target?.querySelector('[aria-current="true"],button[aria-pressed="true"]');
      (selected || target)?.focus({ preventScroll: true });
    }
    return true;
  }
  window.AetherSplitView = { show };
})();
