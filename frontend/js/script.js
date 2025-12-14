// bar Code generator code
 function generateBarcode() {
      const value = document.getElementById('barcodeData').value;
      const type = document.getElementById('barcodeType').value;
      JsBarcode("#barcode", value, {
        format: type,
        lineColor: "#000",
        width: 2,
        height: 60,
        displayValue: true
      });
    }

    function downloadSVG() {
      const svg = document.getElementById("barcode");
      const data = new XMLSerializer().serializeToString(svg);
      const blob = new Blob([data], {type: "image/svg+xml"});
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "barcode.svg";
      a.click();
    }

    function downloadPNG() {
      const svg = document.getElementById("barcode");
      const xml = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        const url = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = url;
        a.download = "barcode.png";
        a.click();
      };
      img.src = "data:image/svg+xml;base64," + btoa(xml);
    }

    // auto-generate on page load
    generateBarcode();



    // email 

    emailjs.init("CsDLE7gud97YaYJET");

document.getElementById("feedbackForm").addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_6c2nsz2",
        "template_fndhghq",
        this
    ).then(() => {
        alert("Email sent successfully!");
        this.reset();
    }, (error) => {
        alert("Error: " + error.text);
    });
});

