const API_URL = "https://b-aackend.onrender.com/predict";

const fileInput = document.getElementById("file-upload");
const previewImg = document.getElementById("preview");
const statusText = document.getElementById("status-text");
const resultDiv = document.getElementById("prediction-result");
const resultClass = document.getElementById("result-class");
const resultConfidence = document.getElementById("result-confidence");
const clearButton = document.getElementById("clear-button");
const fileWrapper = document.getElementById("file-input-wrapper");

fileInput.addEventListener("change", async () => {
  const file = fileInput.files[0];
  if (!file) return;

  // Show preview
  const objectUrl = URL.createObjectURL(file);
  previewImg.src = objectUrl;
  previewImg.style.display = "block";
  fileWrapper.style.display = "none";
  statusText.textContent = "Processing...";
  resultDiv.style.display = "none";
  clearButton.style.display = "none";

  // Send to backend
  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: formData
    });

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    statusText.textContent = "";
    resultClass.textContent = data.class;
    resultConfidence.textContent = (parseFloat(data.confidence) * 100).toFixed(2) + "%";
    resultDiv.style.display = "block";
    clearButton.style.display = "inline-block";
  } catch (err) {
    console.error(err);
    statusText.textContent = "Error processing image.";
  }
});

clearButton.addEventListener("click", () => {
  fileInput.value = "";
  previewImg.src = "";
  previewImg.style.display = "none";
  resultDiv.style.display = "none";
  clearButton.style.display = "none";
  fileWrapper.style.display = "block";
  statusText.textContent = "";
});
