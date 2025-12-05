// OPEN QR POPUP
function openQR() {
  const savedQR = localStorage.getItem("shopQR");

  if (savedQR) {
    $("qrImageDisplay").src = savedQR;
  } else {
    $("qrImageDisplay").src = "";
  }

  $("qrPopup").style.display = "flex";
}

// CLOSE QR POPUP
function closeQR() {
  $("qrPopup").style.display = "none";
}

// UPLOAD QR IMAGE
function uploadQR() {
  const file = $("qrFileInput").files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const base64 = e.target.result;

    // Save QR in LocalStorage
    localStorage.setItem("shopQR", base64);

    // Update display
    $("qrImageDisplay").src = base64;
  };

  reader.readAsDataURL(file);
}
