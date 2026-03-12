// Switch between sections
function showSection(id) {
    document.getElementById('inventory').style.display = id === 'inventory' ? 'block' : 'none';
    document.getElementById('tyres').style.display = id === 'tyres' ? 'block' : 'none';
}

// Math for GST
function calcGST() {
    let rate = parseFloat(document.getElementById('baseRate').value) || 0;
    let gst = parseFloat(document.getElementById('gstPercent').value) || 0;
    let total = rate + (rate * gst / 100);
    document.getElementById('totalLabel').innerText = `Total: ₹${total.toFixed(2)}`;
}

// Math for Run KM
function calcRunKm() {
    let n = parseInt(document.getElementById('newKm').value) || 0;
    let o = parseInt(document.getElementById('oldKm').value) || 0;
    document.getElementById('runKmLabel').innerText = `Run KM: ${n - o}`;
}

// Filter Function
function filterTable(tableId, query) {
    let rows = document.querySelectorAll(`#${tableId} tbody tr`);
    rows.forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(query.toLowerCase()) ? '' : 'none';
    });
}

// Add data to table (Dummy logic for now)
function addInventory() {
    let table = document.querySelector("#invTable tbody");
    let row = table.insertRow();
    row.innerHTML = `<td>${new Date().toLocaleDateString()}</td>
                     <td>${document.getElementById('partName').value}</td>
                     <td>${document.getElementById('partyName').value}</td>
                     <td>${document.getElementById('totalLabel').innerText}</td>`;
}
