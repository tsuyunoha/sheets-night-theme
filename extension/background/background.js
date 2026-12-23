async function isEnabled() {
  const { enabled = true } = await chrome.storage.local.get("enabled");
  return enabled;
}

// 工具列圖示和滑鼠移上去的文字，都跟著開關狀態
async function showState() {
  const enabled = await isEnabled();
  const name = enabled ? "on" : "off";
  await chrome.action.setIcon({
    path: { 16: `/icons/${name}16.png`, 32: `/icons/${name}32.png` },
  });
  await chrome.action.setTitle({ title: `試算表夜晚主題：${enabled ? "開啟中" : "已關閉"}` });
}

// 點工具列圖示：切換開關，已開啟的試算表分頁會一起更新
chrome.action.onClicked.addListener(async () => {
  await chrome.storage.local.set({ enabled: !(await isEnabled()) });
  await showState();
});

// Chrome 重開後不會記得換過的圖示，所以每次啟動都重新套用
chrome.runtime.onStartup.addListener(showState);
showState();
