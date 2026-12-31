const focusDialog = document.querySelector("#focus-reader");
const fullscreen = document.querySelector("#fullscreen");
fullscreen.hidden = !document.fullscreenEnabled;
fullscreen.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    fullscreen.hidden = true;
  }
};
document.addEventListener("fullscreenchange", () => {
  fullscreen.textContent = document.fullscreenElement ? "Kisebb ablak" : "Teljes képernyő";
});
document.querySelector("#leave").onclick = () => focusDialog.close();
focusDialog.onclose = () => {
  if (document.fullscreenElement) document.exitFullscreen();
};

const focusStart = document.querySelector("#focus-start");
const focusText = document.querySelector("#focus-text");
const focusStatus = document.querySelector("#focus-status");
const cardOutput = document.querySelector("#message");

if (cardOutput) {
  const speechControls = document.querySelector("#speak").parentElement;
  const speechInfo = document.querySelector("#speech-info");
  const home = speechControls.parentElement;


  focusStart.disabled = true;
  function syncMessage() {
    focusStart.disabled = document.querySelector("#clear").disabled;
    focusText.textContent = cardOutput.textContent;
    if (focusDialog.open && focusStart.disabled) focusDialog.close();
  }
  new MutationObserver(syncMessage).observe(cardOutput, {childList: true, characterData: true, subtree: true});
  focusStart.onclick = () => {
    syncMessage();
    focusDialog.querySelector(".reader-layout").append(speechControls, speechInfo);
    focusDialog.showModal();
    focusText.focus();
  };
  focusDialog.addEventListener("close", () => {
    document.querySelector("#stop").click();
    home.append(speechControls);
    home.append(speechInfo);
    if (focusStart.disabled) document.querySelector("[data-message]").focus();
    else focusStart.focus();
  });
} else if (focusStart) {
  const done = document.querySelector("#done");
  const undo = document.querySelector("#undo");
  const history = [];
  function showNext() {
    const boxes = [...document.querySelectorAll("#shopping-items input")];
    const next = boxes.find(box => !box.checked);
    focusStatus.textContent = "Kész: " + boxes.filter(box => box.checked).length + " / " + boxes.length;
    focusText.textContent = next ? next.nextElementSibling.textContent : "Minden kész!";
    done.textContent = next?.dataset.guide ? "Lépések indítása" : "Kész ✓";
    done.disabled = !next;
    undo.disabled = !history.length;
    if (document.activeElement?.disabled) focusText.focus();
  }
  focusStart.onclick = () => {
    history.length = 0;
    showNext();
    focusDialog.showModal();
    focusText.focus();
  };
  done.onclick = () => {
    const box = document.querySelector("#shopping-items input:not(:checked)");
    if (!box) return;
    function complete() {
      history.push(box);
      box.click();
      showNext();
      focusText.focus();
    }
    if (box.dataset.guide) stepReader.open(guideStore.find(box.dataset.guide), complete);
    else complete();
  };
  undo.onclick = () => {
    history.pop()?.click();
    showNext();
  };
}
