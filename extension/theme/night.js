// 預設開啟；關閉時在 <html> 加上 night-theme-off
function applyTheme(enabled = true) {
  document.documentElement.classList.toggle("night-theme-off", !enabled);
}

chrome.storage.local.get("enabled").then(({ enabled }) => applyTheme(enabled));

chrome.storage.onChanged.addListener(({ enabled }) => {
  if (enabled) applyTheme(enabled.newValue);
});
