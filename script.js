function convertImageToBase64() {
    const file = document.getElementById("prodImgFile").files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById("prodImg").value = e.target.result;  // set Base64
    };
    reader.readAsDataURL(file);
}
