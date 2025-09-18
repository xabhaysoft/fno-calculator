// Hard-coded F&O stock lot sizes and strike steps (sample list)
const fnoData = {
  "INFY": { lot: 300, step: 50, cmp: 1725 },
  "TCS": { lot: 150, step: 50, cmp: 3850 },
  "RELIANCE": { lot: 250, step: 100, cmp: 2960 },
  "HDFCBANK": { lot: 550, step: 50, cmp: 1550 },
  "ICICIBANK": { lot: 1375, step: 25, cmp: 1120 }
  // 👉 You can extend this list with all F&O stocks
};

// Populate dropdown
window.onload = () => {
  let stockSelect = document.getElementById("stock");
  for (let s in fnoData) {
    let opt = document.createElement("option");
    opt.value = s;
    opt.innerHTML = s;
    stockSelect.appendChild(opt);
  }
};

function calculate() {
  let investment = parseFloat(document.getElementById("investment").value);
  let stock = document.getElementById("stock").value;
  let data = fnoData[stock];

  if (!investment || !stock) {
    document.getElementById("results").innerHTML = "⚠️ Please enter investment and select stock.";
    return;
  }

  let lot = data.lot;
  let cmp = data.cmp;
  let step = data.step;

  // Contract value (approx) = strike * lot
  let approxStrikes = [];

  // Generate strikes around CMP
  let baseStrike = Math.round(cmp / step) * step;
  for (let i = -3; i <= 3; i++) {
    let strike = baseStrike + i * step;
    let contractValue = strike * lot;
    if (contractValue <= investment) {
      approxStrikes.push({ strike, contractValue });
    }
  }

  // Build result table
  let html = `<table border="1" cellpadding="5">
                <tr><th>Strike Price</th><th>Contract Value (₹)</th><th>Type</th></tr>`;
  approxStrikes.forEach(s => {
    html += `<tr>
               <td>${s.strike}</td>
               <td>${s.contractValue.toLocaleString()}</td>
               <td>CE / PE</td>
             </tr>`;
  });
  html += `</table>`;

  document.getElementById("results").innerHTML = html;
}
