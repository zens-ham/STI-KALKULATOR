const namaKalkulator = "STI KALKULATOR";
let inputBox = document.getElementById("inputBox");
let result = document.getElementById("result");

// input tombol
function input(value) {
    inputBox.value += value;
}

function clearAll() {
    inputBox.value = "";
    result.innerText = "0";
}

function deleteLast() {
    inputBox.value = inputBox.value.slice(0, -1);
}

// 🔊 suara
function speak(text) {
    let speech = new SpeechSynthesisUtterance(text);
    speech.lang = "id-ID";
    window.speechSynthesis.speak(speech);
}

// NLP sederhana
function parseNLP(text) {
    text = text.toLowerCase();

    const numbers = {
        "nol": 0, "satu": 1, "dua": 2, "tiga": 3,
        "empat": 4, "lima": 5, "enam": 6,
        "tujuh": 7, "delapan": 8, "sembilan": 9,
        "sepuluh": 10
    };

    // ubah kata angka jadi angka
    Object.keys(numbers).forEach(word => {
        text = text.replaceAll(word, numbers[word]);
    });

    // ubah operator
    text = text
        .replaceAll("tambah", "+")
        .replaceAll("kurang", "-")
        .replaceAll("kali", "*")
        .replaceAll("dikali", "*")
        .replaceAll("bagi", "/")
        .replaceAll("dibagi", "/");

    // ❗ hapus kata selain angka & operator
    text = text.replace(/[^0-9+\-*/%.]/g, '');

    return text;
}
// cek pertanyaan khusus
function checkQuestion(text) {
    text = text.toLowerCase();

    if (
        text.includes("siapa saya") ||
        text.includes("nama saya") ||
        text.includes("siapa nama kamu") ||
        text.includes("nama kamu siapa")
    ) {
        let jawab = "Nama saya " + namaKalkulator;
        
        result.innerText = jawab;
        speak(jawab);

        return true;
    }

    return false;
}

// hitung
function calculate() {
    let text = inputBox.value;

    // cek dulu apakah pertanyaan
    if (checkQuestion(text)) return;

    try {
        let expression = parseNLP(text);
        let hasil = eval(expression);

        result.innerText = hasil;
        speak("Hasilnya " + hasil);

    } catch {
        result.innerText = "Error";
        speak("Terjadi kesalahan");
    }
}
// buka popup
function showPopup(text) {
    document.getElementById("popup").style.display = "flex";
    document.getElementById("popupText").innerText = text;
    speak(text);
}

// tutup popup
function closePopup() {
    document.getElementById("popup").style.display = "none";
}

// ambil kata benda (mobil, apel, dll)
function getObject(text) {
    let words = text.split(" ");
    let objects = words.filter(w => isNaN(w) && 
        !["tambah","kurang","kali","bagi","dibagi","dikali"].includes(w)
    );
    return objects[0] || "";
}

// UPDATE calculate
function calculate() {
    let text = inputBox.value;

    if (checkQuestion(text)) return;

    try {
        let object = getObject(text);
        let expression = parseNLP(text);
        let hasil = eval(expression);

        result.innerText = hasil;

        let cerita = "";

        if (text.includes("tambah")) {
            cerita = `Jika kamu memiliki ${expression.split('+')[0]} ${object} lalu mendapatkan ${expression.split('+')[1]} ${object}, maka sekarang kamu memiliki ${hasil} ${object}.`;
        } 
        else if (text.includes("kurang")) {
            cerita = `Jika kamu memiliki ${expression.split('-')[0]} ${object} lalu kehilangan ${expression.split('-')[1]} ${object}, maka tersisa ${hasil} ${object}.`;
        } 
        else if (text.includes("kali")) {
            cerita = `Jika ada ${expression.split('*')[0]} kelompok masing-masing berisi ${expression.split('*')[1]} ${object}, maka totalnya adalah ${hasil} ${object}.`;
        } 
        else if (text.includes("bagi")) {
            cerita = `${expression.split('/')[0]} ${object} dibagi ke ${expression.split('/')[1]} bagian, maka masing-masing mendapat ${hasil} ${object}.`;
        } 
        else {
            cerita = "Hasilnya adalah " + hasil;
        }

        showPopup(cerita);

    } catch {
        result.innerText = "Error";
        showPopup("Maaf, saya tidak mengerti perhitungan tersebut.");
    }
}