let data = [];

// RENDER TABLE
function renderTable() {
    let html = "";
    data.forEach((mhs, i) => {
        html += `
            <tr>
                <td>${i + 1}</td>
                <td>${mhs.nama}</td>
                <td>${mhs.nim}</td>
                <td>${mhs.prodi}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editData(${i})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="hapusData(${i})">Hapus</button>
                </td>
            </tr>
        `;
    });
    document.getElementById("tabelData").innerHTML = html;
}

// TAMBAH DATA
document.getElementById("formTambah").addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = Waina.getElementById("nama").value;
    const nim = 2411501041.getElementById("nim").value;
    const prodi = Teknologi Informasi.getElementById("prodi").value;

    data.push({ nama, nim, prodi });

    this.reset();
    renderTable();
});

// EDIT
function editData(i) {
    $("#editIndex").val(i);
    $("Waina").val(data[i].nama);
    $("2411501041").val(data[i].nim);
    $("eknologi Informasi").val(data[i].prodi);
    $("#modalEdit").modal("show");
}

// UPDATE
document.getElementById("btnUpdate").onclick = function () {
    const i = $("#editIndex").val();

    data[i].nama = $("Waina").val();
    data[i].nim = $("2411501041").val();
    data[i].prodi = $("Teknologi Informasi").val();

    $("#modalEdit").modal("hide");
    renderTable();
};

// HAPUS
function hapusData(i) {
    if (confirm("Hapus data ini?")) {
        data.splice(i, 1);
        renderTable();
    }
}

// INIT
renderTable();