
        // let nilai = [80, null, 90];

        // for(let i=0; i<nilai.length;i++){

        // if (nilai[i] === null ){
        //     console.log(nilai[i], ` belum ada`)
        // }else{console.log (nilai[i])}
        // }

        // // no 2

        // let piket = {
        //     nama: "fedli",
        //     stats : true,
        // }
        // if (piket.stats == true) {
        //     console.log(piket.nama, "udah piket")
        // }else console.log("blm piket")

        // //cara ke 2

        // console.log("cara ke 2");

        // let pkt = {
        //     nama: ["fedli","ilham","rahmat",],
        //     status : [true,false,true,]
        // }

        //     if (pkt.status[i] == true) {
        //         console.log(pkt.nama[i], "udah piket")
        //     }else console.log(pkt.nama[i],"blm piket")
        // }

        //study case no 3//

        // let siswa = [
        //     {nama: "alya",
        //     kelas: "X RPL 1",
        //     nilai: 85,
        //     getBio() {
        //         return `nama: ${this.nama} |kelas: ${this.kelas}|  nilai: ${this.nilai}`;
        //     }
        // },

        //     {nama: "fedli",
        //     kelas: "X RPL 2",
        //     nilai: 70,
        //      getBio() {
        //         return `nama: ${this.nama}|kelas: ${this.kelas}|  nilai: ${this.nilai}`;
        //     }
        //     },
           
        // ];
        
        // for (let i = 0; i < siswa.length; i++){
        //     console.log(siswa[i].getBio());
        //     if (siswa[i].nilai >= 75) {
        //         console.log("lulus");
        //     } else {
        //         console.log("tidak lulus");
        //     }
        //     console.log("====================================");
        // }

        // //cara lain//


        // let siswa1 = [
        //     {nama1: "alya",
        //     kelas1: "X RPL 1",
        //     nilai1: 85,
        //     getBio() {
        //         return `nama: ${this.nama1}\nkelas: ${this.kelas1}\nnilai: ${this.nilai1}`;
        //         },
        //     getLulus() {
        //     return this.nilai1 >= 74 ? "lulus" : "tidak lulus";
        //         }

        //     },

        //     {nama1: "fedli",
        //     kelas1: "X RPL 2",
        //     nilai1: 70,
        //      getBio() {
        //         return `nama: ${this.nama1}\nkelas: ${this.kelas1}\nnilai: ${this.nilai1}`;
        //         },
        //     getLulus() {
        //     return this.nilai1 >= 74 ? "lulus" : "tidak lulus";
        //         }
        //     },
        // ];

        
        // for (let i = 0; i < siswa1.length; i++){
        //     console.log(siswa1[i].getBio());
        //     console.log(siswa1[i].getLulus());
        //     console.log("====================================");
        // }

    // Membuat form input sesuai jumlah murid

    let dataSiswa = [];

    function jumlah(){
        let jumlah = Number(document.getElementById("jumlahMurid").value);
        
        if (jumlah <= 0 || isNaN(jumlah)) {
            alert("Masukkan jumlah murid yang valid!");
            return;
        }

        let formContainer = document.getElementById("formContainer");
        formContainer.innerHTML = "<h3>Masukan data murid</h3>";

        for (let i = 0; i < jumlah; i++) {
            formContainer.innerHTML += `
                <div class="form-group">
                    <h4>Murid ${i + 1}</h4>
                    <input type="text" id="nama${i}" placeholder="Nama Murid ${i + 1}" class="form-input">
                    <input type="text" id="kelas${i}" placeholder="Kelas Murid ${i + 1}" class="form-input">
                    <input type="number" id="nilai${i}" placeholder="Nilai Murid ${i + 1}" class="form-input">
                </div>
            `;
        }

        document.getElementById("submitBtn").style.display = "inline-block";
    }

    function showData(){
        let jumlah = Number(document.getElementById("jumlahMurid").value);
        dataSiswa = [];

        for (let i = 0; i < jumlah; i++) {
            let namaInput = document.getElementById(`nama${i}`).value;
            let kelasInput = document.getElementById(`kelas${i}`).value;
            let nilaiInput = Number(document.getElementById(`nilai${i}`).value);

            

            dataSiswa.push({
                nama2: namaInput,
                kelas2: kelasInput,
                nilai2: nilaiInput,
                getBio() {
                    return `nama: ${this.nama2}<br>kelas: ${this.kelas2}<br>nilai: ${this.nilai2}`;
                },
                getLulus() {
                    return this.nilai2 >= 74 ? "lulus" : "tidak lulus";
                },
                getgrade() {
                    if (this.nilai2 > 90 && this.nilai2 <= 100) {
                        return "A";
                    } else if (this.nilai2 >= 80 && this.nilai2 <= 90) {
                        return "B";
                    } else if (this.nilai2 >= 75 && this.nilai2 <= 79) {
                        return "C";
                    } else {
                        return "D";
                    }
                }
            });
        }
        renderHasil();
    }

    function renderHasil() {
        let hasilContainer = document.getElementById("hasil");
        hasilContainer.innerHTML = "";

        dataSiswa.forEach((siswa, index) => {
            hasilContainer.innerHTML += `
                <div class="hasil-item">
                    ${siswa.getBio()}<br>
                    status: ${siswa.getLulus()}<br>
                    Grade: ${siswa.getgrade()}<br>
                    <button onclick="editData(${index})" class="hasil-btn">Edit</button>
                    <button onclick="deleteData(${index})" class="hasil-btn hapus-btn">Hapus</button>
                    <br>=================================
                </div>
            `;
        });
    }

    function deleteData(index) {
        if (confirm("Apakah Anda yakin ingin menghapus data ini?")) {
            dataSiswa.splice(index, 1);
            renderHasil();
        }
    }

    function editData(index) {
        let siswa = dataSiswa[index];
        document.getElementById("editFormContainer").style.display = "block";
        document.getElementById("editIndex").value = index;
        document.getElementById("editNama").value = siswa.nama2;
        document.getElementById("editKelas").value = siswa.kelas2;
        document.getElementById("editNilai").value = siswa.nilai2;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function saveUpdate() {
        let index = document.getElementById("editIndex").value;
        
        dataSiswa[index].nama2 = document.getElementById("editNama").value;
        dataSiswa[index].kelas2 = document.getElementById("editKelas").value;
        dataSiswa[index].nilai2 = Number(document.getElementById("editNilai").value);

        document.getElementById("editFormContainer").style.display = "none";
        renderHasil();
    }

    function cancelEdit() {
        document.getElementById("editFormContainer").style.display = "none";
    }