
// =====================================
// SISTEM INFORMASI KEPEGAWAIAN
// FILE: app.js
// =====================================

// Mengambil data dari LocalStorage
let employees = JSON.parse(localStorage.getItem("employees"));

if (!Array.isArray(employees)) {
    employees = [...dataAwalPegawai];
    saveData();
}

// =====================================
// PENYIMPANAN DATA
// =====================================

function saveData() {
    localStorage.setItem("employees", JSON.stringify(employees));
}

// =====================================
// FORMAT STATUS
// =====================================

function statusHTML(status) {
    const kelas = status === "Aktif" ? "aktif" : "nonaktif";

    return `<span class="status ${kelas}">${status}</span>`;
}

// =====================================
// NAVIGASI MENU
// =====================================

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const target = this.dataset.page;

        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        document.querySelectorAll(".page").forEach(page => {
            page.classList.remove("active");
        });

        this.classList.add("active");
        document.getElementById(target).classList.add("active");

        const titles = {
            dashboard: "Dashboard",
            pegawai: "Data Pegawai",
            jabatan: "Jabatan",
            laporan: "Laporan"
        };

        document.getElementById("page-title").textContent = titles[target];

        renderAll();
    });
});

// =====================================
// DASHBOARD
// =====================================

function updateDashboard() {
    const aktif = employees.filter(item => item.status === "Aktif").length;
    const nonaktif = employees.filter(item => item.status === "Nonaktif").length;

    const jabatan = [...new Set(employees.map(item => item.jabatan))];

    document.getElementById("totalPegawai").textContent = employees.length;
    document.getElementById("pegawaiAktif").textContent = aktif;
    document.getElementById("pegawaiNonaktif").textContent = nonaktif;
    document.getElementById("totalJabatan").textContent = jabatan.length;

    const dashboardTable = document.getElementById("dashboardTable");

    dashboardTable.innerHTML = employees.slice(0, 5).map(item => `
        <tr>
            <td>${item.id}</td>
            <td>${item.nama}</td>
            <td>${item.jabatan}</td>
            <td>${item.departemen}</td>
            <td>${statusHTML(item.status)}</td>
        </tr>
    `).join("");
}

// =====================================
// MENAMPILKAN DATA PEGAWAI
// =====================================

function renderEmployees() {
    const keyword = document.getElementById("searchInput").value.toLowerCase();
    const filter = document.getElementById("filterStatus").value;

    const filtered = employees.filter(item => {
        const cocokPencarian =
            item.nama.toLowerCase().includes(keyword) ||
            item.id.toLowerCase().includes(keyword);

        const cocokStatus = !filter || item.status === filter;

        return cocokPencarian && cocokStatus;
    });

    const table = document.getElementById("employeeTable");

    table.innerHTML = filtered.map((item, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${item.id}</td>
            <td>${item.nama}</td>
            <td>${item.gender}</td>
            <td>${item.jabatan}</td>
            <td>${item.departemen}</td>
            <td>${statusHTML(item.status)}</td>
            <td>
                <button class="btn-action btn-detail"
                    onclick="showDetail('${item.id}')"
                    title="Detail">
                    <i class="fas fa-eye"></i>
                </button>

                <button class="btn-action btn-edit"
                    onclick="editEmployee('${item.id}')"
                    title="Edit">
                    <i class="fas fa-pen"></i>
                </button>

                <button class="btn-action btn-delete"
                    onclick="deleteEmployee('${item.id}')"
                    title="Hapus">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join("");

    if (filtered.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="8" style="text-align:center">
                    Data pegawai tidak ditemukan.
                </td>
            </tr>
        `;
    }

    document.getElementById("dataCount").textContent =
        `Menampilkan ${filtered.length} dari ${employees.length} pegawai`;
}

// =====================================
// TAMBAH PEGAWAI
// =====================================

function openForm() {
    document.getElementById("employeeForm").reset();
    document.getElementById("editId").value = "";

    document.getElementById("employeeId").readOnly = false;
    document.getElementById("modalTitle").textContent = "Tambah Pegawai";

    document.getElementById("employeeModal").classList.add("show");
}

function closeForm() {
    document.getElementById("employeeModal").classList.remove("show");
}

// =====================================
// SIMPAN DAN EDIT PEGAWAI
// =====================================

document.getElementById("employeeForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const editId = document.getElementById("editId").value;
    const id = document.getElementById("employeeId").value.trim().toUpperCase();

    const employee = {
        id: id,
        nama: document.getElementById("employeeName").value.trim(),
        gender: document.getElementById("gender").value,
        jabatan: document.getElementById("position").value,
        departemen: document.getElementById("department").value.trim(),
        email: document.getElementById("email").value.trim(),
        telepon: document.getElementById("phone").value.trim(),
        tanggalMasuk: document.getElementById("joinDate").value,
        status: document.getElementById("status").value
    };

    if (editId) {
        const index = employees.findIndex(item => item.id === editId);

        if (index !== -1) {
            employees[index] = employee;
            alert("Data pegawai berhasil diperbarui!");
        }
    } else {
        const duplicate = employees.some(item => item.id === id);

        if (duplicate) {
            alert("ID pegawai sudah digunakan!");
            return;
        }

        employees.push(employee);
        alert("Data pegawai berhasil ditambahkan!");
    }

    saveData();
    closeForm();
    renderAll();
});

// =====================================
// EDIT PEGAWAI
// =====================================

function editEmployee(id) {
    const item = employees.find(employee => employee.id === id);

    if (!item) return;

    document.getElementById("editId").value = item.id;
    document.getElementById("employeeId").value = item.id;
    document.getElementById("employeeId").readOnly = true;

    document.getElementById("employeeName").value = item.nama;
    document.getElementById("gender").value = item.gender;
    document.getElementById("position").value = item.jabatan;
    document.getElementById("department").value = item.departemen;
    document.getElementById("email").value = item.email;
    document.getElementById("phone").value = item.telepon;
    document.getElementById("joinDate").value = item.tanggalMasuk;
    document.getElementById("status").value = item.status;

    document.getElementById("modalTitle").textContent = "Edit Data Pegawai";
    document.getElementById("employeeModal").classList.add("show");
}

// =====================================
// HAPUS PEGAWAI
// =====================================

function deleteEmployee(id) {
    const konfirmasi = confirm("Apakah kamu yakin ingin menghapus data pegawai ini?");

    if (!konfirmasi) return;

    employees = employees.filter(item => item.id !== id);

    saveData();
    renderAll();

    alert("Data pegawai berhasil dihapus!");
}

// =====================================
// DETAIL PEGAWAI
// =====================================

function showDetail(id) {
    const item = employees.find(employee => employee.id === id);

    if (!item) return;

    const detailContent = document.getElementById("detailContent");

    const details = [
        ["ID Pegawai", item.id],
        ["Nama Pegawai", item.nama],
        ["Jenis Kelamin", item.gender],
        ["Jabatan", item.jabatan],
        ["Departemen", item.departemen],
        ["Email", item.email],
        ["Nomor Telepon", item.telepon],
        ["Tanggal Masuk", item.tanggalMasuk],
        ["Status", item.status]
    ];

    detailContent.innerHTML = details.map(([label, value]) => `
        <div class="detail-item">
            <strong>${label}</strong>
            <span>${value}</span>
        </div>
    `).join("");

    document.getElementById("detailModal").classList.add("show");
}

function closeDetail() {
    document.getElementById("detailModal").classList.remove("show");
}

// =====================================
// PENCARIAN DAN FILTER
// =====================================

document.getElementById("searchInput").addEventListener("input", renderEmployees);

document.getElementById("filterStatus").addEventListener("change", renderEmployees);

// =====================================
// DAFTAR JABATAN
// =====================================

function renderPositions() {
    const positions = [...new Set(employees.map(item => item.jabatan))];

    document.getElementById("positionList").innerHTML = positions.map(position => {
        const jumlah = employees.filter(item => item.jabatan === position).length;

        return `
            <div class="position-item">
                <h4>${position}</h4>
                <p>${jumlah} Pegawai</p>
            </div>
        `;
    }).join("");
}

// =====================================
// LAPORAN PEGAWAI
// =====================================

function renderReport() {
    const aktif = employees.filter(item => item.status === "Aktif").length;
    const nonaktif = employees.filter(item => item.status === "Nonaktif").length;

    document.getElementById("reportContent").innerHTML = `
        <div class="report-summary">
            <p><strong>Total Pegawai:</strong> ${employees.length}</p>
            <p><strong>Pegawai Aktif:</strong> ${aktif}</p>
            <p><strong>Pegawai Nonaktif:</strong> ${nonaktif}</p>
            <p><strong>Total Jabatan:</strong> ${new Set(employees.map(item => item.jabatan)).size}</p>
            <p><strong>Tanggal Laporan:</strong> ${new Date().toLocaleDateString("id-ID")}</p>
        </div>
    `;
}

// =====================================
// REFRESH SELURUH TAMPILAN
// =====================================

function renderAll() {
    updateDashboard();
    renderEmployees();
    renderPositions();
    renderReport();
}

// =====================================
// MENJALANKAN APLIKASI
// =====================================

renderAll();
