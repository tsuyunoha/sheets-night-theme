// 有兩處外框和儲存格畫在同一張畫布上，CSS 改不到，所以在 Google 畫的時候換色。
// 其他顏色都不動，儲存格維持原樣。
{
  const EMPTY_AREA = "#f8faf8"; // 表格範圍外的空白區
  const FREEZE_LINE = "#c7c7c7"; // 凍結列、凍結欄的分隔線

  // 分隔線約 4px 粗，螢幕放大比例越高，畫布上的數字越大
  const isLine = (width, height) => Math.min(width, height) <= 5 * Math.max(1, devicePixelRatio);

  function nightColor(color, width, height) {
    if (color === EMPTY_AREA) return "#1c1e20";
    if (color === FREEZE_LINE && isLine(width, height)) return "#4a4d51";
    return null;
  }

  const proto = CanvasRenderingContext2D.prototype;
  const nativeFillRect = proto.fillRect;

  proto.fillRect = function (x, y, width, height) {
    const isOff = document.documentElement.classList.contains("night-theme-off");
    const original = this.fillStyle;
    const night = isOff ? null : nightColor(original, width, height);
    if (night) this.fillStyle = night;
    nativeFillRect.call(this, x, y, width, height);
    if (night) this.fillStyle = original;
  };
}
