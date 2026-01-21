document.getElementById("foto").addEventListener("change", function (event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      photoSrc = e.target.result;
      const img = document.getElementById("photo-preview");
      img.src = photoSrc;
      img.style.display = "block";
      document.querySelector(".drag-instruction").style.display = "block";
    };
    reader.readAsDataURL(file);
  }
});

const img = document.getElementById("photo-preview");
let isDragging = false;
let startY, startTop;

img.addEventListener("mousedown", (e) => {
  isDragging = true;
  startY = e.clientY;
  startTop = img.offsetTop;
  img.style.position = "absolute";
  img.style.zIndex = 1000;
});

document.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  const deltaY = e.clientY - startY;
  img.style.top = startTop + deltaY + "px";
});

document.addEventListener("mouseup", () => {
  isDragging = false;
});

function tampilkanData() {
  const errorMessages = document.querySelectorAll(".error-message");
  errorMessages.forEach((msg) => (msg.style.display = "none"));

  const nama = document.getElementById("nama").value.trim();
  const tanggalLahir = document.getElementById("tanggal-lahir").value.trim();
  const jurusan = document.getElementById("jurusan").value.trim();
  const sekolah = document.getElementById("sekolah").value.trim();
  const hobi = document.getElementById("hobi").value.trim();
  const instagram = document.getElementById("instagram").value.trim();

  let isValid = true;
  if (!nama) {
    document.getElementById("error-nama").style.display = "block";
    isValid = false;
  }
  if (!tanggalLahir) {
    document.getElementById("error-tanggal-lahir").style.display = "block";
    isValid = false;
  }
  if (!jurusan) {
    document.getElementById("error-jurusan").style.display = "block";
    isValid = false;
  }
  if (!sekolah) {
    document.getElementById("error-sekolah").style.display = "block";
    isValid = false;
  }
  if (!hobi) {
    document.getElementById("error-hobi").style.display = "block";
    isValid = false;
  }
  if (!instagram) {
    document.getElementById("error-instagram").style.display = "block";
    isValid = false;
  }

  if (!isValid) {
    document.getElementById("output").style.display = "none";
    return;
  }

  const output = document.getElementById("output");
  let photoHTML = "";
  if (photoSrc) {
    photoHTML = `<img src="${photoSrc}" alt="Foto Profil">`;
  }

  output.innerHTML = `
                <div style="display: flex; align-items: flex-start; gap: 20px;">
                    <div style="flex: 1;">
                        <h2>🌟 Data Diri Anda 🌟</h2>
                        <p><strong>Nama Lengkap:</strong> ${nama}</p>
                        <p><strong>Tanggal Lahir:</strong> ${tanggalLahir}</p>
                        <p><strong>Jurusan:</strong> ${jurusan}</p>
                        <p><strong>Sekolah:</strong> ${sekolah}</p>
                        <p><strong>Hobi:</strong> ${hobi}</p>
                        <p><strong>Instagram:</strong> @${instagram}</p>
                    </div>
                    ${photoHTML}
                </div>
            `;
  output.style.display = "block";
}
