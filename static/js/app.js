// ===== SAMPLE DATA =====
const sampleData = {
    cammeo: {
        area: 15231, perimeter: 525.58, major_axis: 229.75,
        minor_axis: 85.09, eccentricity: 0.9289, convex_area: 15617, extent: 0.5729
    },
    osmancik: {
        area: 10694, perimeter: 414.26, major_axis: 171.35,
        minor_axis: 80.12, eccentricity: 0.8823, convex_area: 10917, extent: 0.7241
    }
};

let sampleToggle = 0;

// ===== FILL SAMPLE =====
document.getElementById('fillSample')?.addEventListener('click', () => {
    const data = sampleToggle % 2 === 0 ? sampleData.cammeo : sampleData.osmancik;
    document.getElementById('area').value = data.area;
    document.getElementById('perimeter').value = data.perimeter;
    document.getElementById('major_axis').value = data.major_axis;
    document.getElementById('minor_axis').value = data.minor_axis;
    document.getElementById('eccentricity').value = data.eccentricity;
    document.getElementById('convex_area').value = data.convex_area;
    document.getElementById('extent').value = data.extent;
    sampleToggle++;
});

// ===== PREDICT =====
document.getElementById('predictForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('.btn-primary');
    btn.textContent = '⏳ Memproses...';
    btn.disabled = true;

    const payload = {
        area: document.getElementById('area').value,
        perimeter: document.getElementById('perimeter').value,
        major_axis: document.getElementById('major_axis').value,
        minor_axis: document.getElementById('minor_axis').value,
        eccentricity: document.getElementById('eccentricity').value,
        convex_area: document.getElementById('convex_area').value,
        extent: document.getElementById('extent').value
    };

    try {
        const res = await fetch('/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json();

        if (data.success) {
            showResult(data.result);
        } else {
            alert('Error: ' + data.error);
        }
    } catch (err) {
        alert('Gagal terhubung ke server.');
    } finally {
        btn.textContent = '🔍 Prediksi Sekarang';
        btn.disabled = false;
    }
});

function showResult(result) {
    const card = document.getElementById('resultCard');
    card.style.display = 'block';

    const isCammeo = result.class === 'Cammeo';

    document.getElementById('riceIconBig').textContent = isCammeo ? '🌾' : '🍚';
    document.getElementById('riceClass').textContent = result.class;
    document.getElementById('riceConfidence').textContent =
        `Keyakinan: ${result.confidence}%`;

    const cPct = result.probabilities['Cammeo'] ?? 0;
    const oPct = result.probabilities['Osmancik'] ?? 0;

    document.getElementById('cammeoProbBar').style.width = cPct + '%';
    document.getElementById('osmancikProbBar').style.width = oPct + '%';
    document.getElementById('cammeoProbPct').textContent = cPct + '%';
    document.getElementById('osmancikProbPct').textContent = oPct + '%';

    const infoEl = document.getElementById('riceInfo');
    if (isCammeo) {
        infoEl.className = 'rice-info';
        infoEl.textContent = '🌾 Beras Cammeo berasal dari Italia, berbentuk lonjong dengan eksentrisitas tinggi dan biasa digunakan untuk risotto.';
    } else {
        infoEl.className = 'rice-info osmancik-info';
        infoEl.textContent = '🍚 Beras Osmancik berasal dari Turki, berbentuk lebih pendek dan gemuk, umumnya digunakan dalam masakan Turki.';
    }

    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
