let activeTab = "upload";
let fileContent = "";

function switchTab(tab) {
  activeTab = tab;

  document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));

  if (tab === "upload") {
    document.querySelectorAll(".tab")[0].classList.add("active");
  } else {
    document.querySelectorAll(".tab")[1].classList.add("active");
  }

  document.getElementById(tab).classList.add("active");
}

document.getElementById("fileInput").addEventListener("change", function () {
  const file = this.files[0];
  document.getElementById("fileName").innerText = file.name;

  const reader = new FileReader();
  reader.onload = () => fileContent = reader.result;
  reader.readAsText(file);
});

function convertData() {
  const format = document.querySelector("input[name='format']:checked").value;
  let data = "";

  if (activeTab === "upload") {
    data = fileContent;
  } else {
    data = document.getElementById("textInput").value;
  }

  if (!data.trim()) {
    alert("Please upload or paste data");
    return;
  }

  try {
    if (format === "csvToJson") {
      const lines = data.split("\n");
      const headers = lines[0].split(",");
      const result = lines.slice(1).map(row => {
        const values = row.split(",");
        let obj = {};
        headers.forEach((h, i) => obj[h.trim()] = values[i]?.trim());
        return obj;
      });
      document.getElementById("output").textContent = JSON.stringify(result, null, 2);
    } 
    else {
      const json = JSON.parse(data);
      const headers = Object.keys(json[0]).join(",");
      const rows = json.map(obj => Object.values(obj).join(","));
      document.getElementById("output").textContent = [headers, ...rows].join("\n");
    }
  } catch {
    alert("Invalid data format 😭");
  }
}

function copyOutput() {
  navigator.clipboard.writeText(document.getElementById("output").innerText);
  alert("Copied ✨");
}


