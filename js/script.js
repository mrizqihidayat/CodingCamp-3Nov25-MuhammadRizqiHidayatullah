document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("messageForm");
  const preview = document.getElementById("preview");
  const welcomeText = document.getElementById("welcome-text");

  const userName = prompt("Masukkan nama Anda:");
  if (userName) welcomeText.textContent = `Hi ${userName}, Welcome To Website`;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const birth = form.birth.value;
    const gender = form.gender.value;
    const message = form.message.value.trim();

    if (!name || !birth || !gender || !message) {
      alert("Semua kolom wajib diisi!");
      return;
    }

    const formattedTime = new Date().toLocaleString("id-ID", {
      timeZone: "Asia/Jakarta",
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    preview.classList.remove("empty");
    preview.innerHTML = `
      <pre>
        Current time : ${formattedTime}
        Nama : ${name}
        Tanggal Lahir : ${birth}
        Jenis Kelamin : ${gender}
        Pesan : ${message}
      </pre>
    `;

    welcomeText.textContent = `Hi ${name}, Welcome To Website`;
    form.reset();
  });
});
