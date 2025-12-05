function openResetConfirm() {
  $("resetPopup").style.display = "flex";
}

function closeResetConfirm() {
  $("resetPopup").style.display = "none";
}

function resetToday() {

    // clear all sales & expenses
    setLS("sales", []);
    setLS("expenses", []);

    // update UI
    loadSummary();
    loadSalesHistory();

    // close popup
    closeResetConfirm();

    alert("System reset complete. Fresh day started.");
}


