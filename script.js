
const input = document.getElementById("barangInput");
const tombolTambah = document.getElementById("tambahBtn");
const wishlist = document.getElementById("wishlist");
const total = document.getElementById("totalBarang");
const temaBtn = document.getElementById("temaBtn");
const body = document.body;

let jumlah = 0;
function updateTotal() {
    total.textContent = "Total Wishlist: " + jumlah;   
}

function tambahBarang() {
    const namaBarang = input.value;

    if(namaBarang === "") {
        alert("Isi dulu barang impiannya!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
    ${namaBarang}
    <button class="hapus">Hapus</button>
    `;

    wishlist.appendChild(li);

    jumlah++;
    updateTotal();
    input.value = "";
    const tombolHapus = li.querySelector(".hapus");
    tombolHapus.addEventListener("click", function() {
        li.remove();
        jumlah--;
        updateTotal();
    });
}

tombolTambah.addEventListener("click", tambahBarang);

temaBtn.addEventListener("click", function() {
    body.classList.toggle("dark");

});
