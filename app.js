// Knowledge Base Default (10 Fakta Awal & 10 Rules Sinkron)
let kb = {
  "domain": "Diagnosis Kebiasaan dan Kendala Mandi",
  "fakta": [
    { "kode": "G01", "nama": "Air terasa sangat dingin" },
    { "kode": "G02", "nama": "Badan terasa sangat lelah" },
    { "kode": "G03", "nama": "Demam atau kedinginan" },
    { "kode": "G04", "nama": "Kulit terasa kering / gatal" },
    { "kode": "G05", "nama": "Waktu sudah larut malam (> 11 malam)" },
    { "kode": "G06", "nama": "Mandi setelah berolahraga berat" },
    { "kode": "G07", "nama": "Air terasa berbau atau keruh" },
    { "kode": "G08", "nama": "Kepala pusing / pening" },
    { "kode": "G09", "nama": "Ruang mandi licin atau minim penerangan" },
    { "kode": "G10", "nama": "Perut terasa sangat lapar" }
  ],
  "rules": [
    { 
      "kode": "R01", 
      "if": ["G01"], 
      "then": "Sensitivitas Udara & Air Dingin", 
      "solusi": "Gunakan air hangat suam-suam kuku atau batasi mandi maksimal 5-10 menit.", 
      "cf": 0.85 
    },
    { 
      "kode": "R02", 
      "if": ["G02"], 
      "then": "Kelelahan Fisik Ringan/Sedang", 
      "solusi": "Mandi dengan air hangat untuk merilekskan otot-otot yang tegang.", 
      "cf": 0.8 
    },
    { 
      "kode": "R03", 
      "if": ["G03"], 
      "then": "Indikasi Penurunan Kondisi Tubuh / Malaise", 
      "solusi": "Seka badan dengan handuk hangat (jangan mandi siram basah kuyup).", 
      "cf": 0.9 
    },
    { 
      "kode": "R04", 
      "if": ["G04"], 
      "then": "Sensitivitas Kulit Kering", 
      "solusi": "Gunakan sabun pelembap (moisturizer) dan hindari mandi air yang terlalu panas.", 
      "cf": 0.85 
    },
    { 
      "kode": "R05", 
      "if": ["G05"], 
      "then": "Mandi di Jam Rawan Larut Malam", 
      "solusi": "Gunakan air hangat, keringkan badan secepatnya, dan langsung pakai pakaian hangat.", 
      "cf": 0.8 
    },
    { 
      "kode": "R06", 
      "if": ["G06"], 
      "then": "Potensi Syok Suhu Pasca Olahraga", 
      "solusi": "Istirahat dulu 15-30 menit hingga keringat mereda dan suhu tubuh stabil.", 
      "cf": 0.9 
    },
    { 
      "kode": "R07", 
      "if": ["G07"], 
      "then": "Kondisi Air Tidak Higienis", 
      "solusi": "Gunakan filter air atau tunda mandi hingga pasokan air bersih.", 
      "cf": 0.95 
    },
    { 
      "kode": "R08", 
      "if": ["G08"], 
      "then": "Gangguan Sirkulasi / Pusing", 
      "solusi": "Duduk saat mandi, hindari gerakan mendadak, dan minum air hangat.", 
      "cf": 0.85 
    },
    { 
      "kode": "R09", 
      "if": ["G09"], 
      "then": "Risiko Bahaya Fisik di Kamar Mandi", 
      "solusi": "Gunakan alas anti-selip dan pastikan lampu penerangan cukup terang.", 
      "cf": 0.9 
    },
    { 
      "kode": "R10", 
      "if": ["G10"], 
      "then": "Risiko Masuk Angin & Mual", 
      "solusi": "Makan makanan ringan/hangat sebelum mandi.", 
      "cf": 0.75 
    }
  ]
};

// Inisialisasi saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
  renderAll();
});

function renderAll() {
  document.getElementById("domain-title").innerText = kb.domain || "Sistem Pakar Mandi";
  renderFaktaList();
  renderFaktaForm();
  renderRulesTable();
  renderRuleFormOptions();
}

// ------------------- CRUD FAKTA -------------------
function renderFaktaList() {
  const container = document.getElementById("fakta-checkboxes");
  container.innerHTML = "";
  kb.fakta.forEach((f) => {
    container.innerHTML += `
      <label class="flex items-center space-x-2 bg-gray-50 p-2 rounded border hover:bg-gray-100 cursor-pointer">
        <input type="checkbox" value="${f.kode}" class="user-fact-cb h-4 w-4 text-blue-600">
        <span class="font-semibold text-blue-700">[${f.kode}]</span>
        <span class="text-gray-800">${f.nama}</span>
      </label>
    `;
  });

  const table = document.getElementById("fakta-crud-table");
  table.innerHTML = "";
  kb.fakta.forEach((f, idx) => {
    table.innerHTML += `
      <tr class="border-b">
        <td class="p-2 font-bold">${f.kode}</td>
        <td class="p-2">${f.nama}</td>
        <td class="p-2 text-center">
          <button onclick="editFakta(${idx})" class="bg-yellow-500 text-white px-2 py-1 rounded text-xs mr-1">Edit</button>
          <button onclick="deleteFakta(${idx})" class="bg-red-500 text-white px-2 py-1 rounded text-xs">Hapus</button>
        </td>
      </tr>
    `;
  });
}

function renderFaktaForm() {
  const nextId = "G" + String(kb.fakta.length + 1).padStart(2, '0');
  document.getElementById("fakta-kode").value = nextId;
  document.getElementById("fakta-nama").value = "";
  document.getElementById("fakta-index").value = "-1";
}

function saveFakta() {
  const kode = document.getElementById("fakta-kode").value.trim();
  const nama = document.getElementById("fakta-nama").value.trim();
  const index = parseInt(document.getElementById("fakta-index").value);

  if (!kode || !nama) return alert("Kode dan nama fakta tidak boleh kosong!");

  if (index >= 0) {
    kb.fakta[index] = { kode, nama };
  } else {
    kb.fakta.push({ kode, nama });
  }
  renderAll();
}

function editFakta(idx) {
  const f = kb.fakta[idx];
  document.getElementById("fakta-kode").value = f.kode;
  document.getElementById("fakta-nama").value = f.nama;
  document.getElementById("fakta-index").value = idx;
}

function deleteFakta(idx) {
  if (confirm("Hapus fakta ini?")) {
    kb.fakta.splice(idx, 1);
    renderAll();
  }
}

// ------------------- CRUD RULES -------------------
function renderRuleFormOptions() {
  const container = document.getElementById("rule-if-container");
  container.innerHTML = "";
  kb.fakta.forEach((f) => {
    container.innerHTML += `
      <label class="inline-flex items-center mr-3 mb-1">
        <input type="checkbox" value="${f.kode}" class="rule-if-cb mr-1">
        <span class="text-xs">${f.kode} (${f.nama})</span>
      </label>
    `;
  });
}

function renderRulesTable() {
  const tbody = document.getElementById("rules-crud-table");
  tbody.innerHTML = "";
  kb.rules.forEach((r, idx) => {
    tbody.innerHTML += `
      <tr class="border-b">
        <td class="p-2 font-bold">${r.kode}</td>
        <td class="p-2 text-xs">${r.if.join(" AND ")}</td>
        <td class="p-2 text-xs font-semibold text-blue-800">${r.then}</td>
        <td class="p-2 text-xs text-gray-600">${r.solusi}</td>
        <td class="p-2 text-xs">${r.cf}</td>
        <td class="p-2 text-center">
          <button onclick="editRule(${idx})" class="bg-yellow-500 text-white px-2 py-1 rounded text-xs mr-1">Edit</button>
          <button onclick="deleteRule(${idx})" class="bg-red-500 text-white px-2 py-1 rounded text-xs">Hapus</button>
        </td>
      </tr>
    `;
  });
}

function saveRule() {
  const kode = document.getElementById("rule-kode").value.trim();
  const thenVal = document.getElementById("rule-then").value.trim();
  const solusiVal = document.getElementById("rule-solusi").value.trim();
  const cfVal = parseFloat(document.getElementById("rule-cf").value) || 0.8;
  const idx = parseInt(document.getElementById("rule-index").value);

  const selectedIf = Array.from(document.querySelectorAll(".rule-if-cb:checked")).map(cb => cb.value);

  if (!kode || selectedIf.length === 0 || !thenVal || !solusiVal) {
    return alert("Harap isi Kode, pilih minimal 1 Kondisi IF, Diagnosa (THEN), dan Solusi!");
  }

  const newRule = { kode, if: selectedIf, then: thenVal, solusi: solusiVal, cf: cfVal };

  if (idx >= 0) {
    kb.rules[idx] = newRule;
  } else {
    kb.rules.push(newRule);
  }

  resetRuleForm();
  renderAll();
}

function editRule(idx) {
  const r = kb.rules[idx];
  document.getElementById("rule-kode").value = r.kode;
  document.getElementById("rule-then").value = r.then;
  document.getElementById("rule-solusi").value = r.solusi;
  document.getElementById("rule-cf").value = r.cf;
  document.getElementById("rule-index").value = idx;

  document.querySelectorAll(".rule-if-cb").forEach(cb => {
    cb.checked = r.if.includes(cb.value);
  });
}

function deleteRule(idx) {
  if (confirm("Hapus rule ini?")) {
    kb.rules.splice(idx, 1);
    renderAll();
  }
}

function resetRuleForm() {
  document.getElementById("rule-kode").value = "R" + String(kb.rules.length + 1).padStart(2, '0');
  document.getElementById("rule-then").value = "";
  document.getElementById("rule-solusi").value = "";
  document.getElementById("rule-cf").value = "0.8";
  document.getElementById("rule-index").value = "-1";
  document.querySelectorAll(".rule-if-cb").forEach(cb => cb.checked = false);
}

// ------------------- ENGINE FORWARD CHAINING -------------------
function runForwardChaining() {
  const selectedFacts = Array.from(document.querySelectorAll(".user-fact-cb:checked")).map(cb => cb.value);
  const traceBox = document.getElementById("trace-output");
  const resultBox = document.getElementById("result-output");

  if (selectedFacts.length === 0) {
    alert("Pilih minimal 1 fakta awal!");
    return;
  }

  let workingMemory = new Set(selectedFacts);
  let firedRules = new Set();
  let traceLog = [];
  let conclusions = [];

  traceLog.push(`Fakta Awal Input: [${Array.from(workingMemory).join(", ")}]\n`);

  let iteration = 1;
  let added = true;

  while (added) {
    added = false;
    traceLog.push(`--- Iterasi ${iteration} ---`);

    for (let r of kb.rules) {
      if (firedRules.has(r.kode)) continue;

      const isMatch = r.if.every(cond => workingMemory.has(cond));
      if (isMatch) {
        firedRules.add(r.kode);
        conclusions.push(r);
        added = true;
        traceLog.push(`Match: Rule ${r.kode} cocok! Kondisi (${r.if.join(" AND ")}) terpenuhi.`);
        traceLog.push(`Act: Menghasilkan -> ${r.then}`);
      }
    }

    if (!added) {
      traceLog.push("Tidak ada rule baru yang cocok. Sistem Berhenti.\n");
    }
    iteration++;
  }

  traceBox.innerText = traceLog.join("\n");

  if (conclusions.length === 0) {
    resultBox.innerHTML = `<div class="p-3 bg-yellow-100 text-yellow-800 rounded">Tidak ada diagnosis/kesimpulan yang terpicu dari fakta yang dipilih.</div>`;
  } else {
    resultBox.innerHTML = conclusions.map(c => `
      <div class="p-4 bg-green-50 border border-green-200 rounded-lg mb-3">
        <h4 class="font-bold text-green-800 text-lg">${c.then} <span class="text-xs bg-green-200 px-2 py-0.5 rounded">CF: ${c.cf}</span></h4>
        <p class="text-sm text-gray-700 mt-1"><strong>Saran/Solusi:</strong> ${c.solusi}</p>
        <p class="text-xs text-gray-500 mt-1">Terpicu oleh Rule: <strong>${c.kode}</strong></p>
      </div>
    `).join("");
  }
}

// Download/Export JSON
function exportJSON() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(kb, null, 2));
  const dlAnchor = document.createElement('a');
  dlAnchor.setAttribute("href", dataStr);
  dlAnchor.setAttribute("download", "rules.json");
  dlAnchor.click();
}