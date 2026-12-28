/* RPL5 PROGRAMMING QUIZ — language-based learning game */
(() => {
  if (!window.RPL5Arcade) return;

  const BANKS = {"programmer":{"name":"Programmer","short":"Konsep dasar dunia pemrograman","icon":"PR","questions":[{"level":1,"question":"Apa yang disebut programmer?","correct":"Orang yang menulis dan mengembangkan program.","distractors":["Orang yang hanya memperbaiki monitor.","Orang yang hanya membuat logo.","Orang yang mengatur kabel listrik.","Orang yang khusus mencetak dokumen."]},{"level":1,"question":"Apa fungsi algorithm dalam pemrograman?","correct":"Menentukan langkah-langkah untuk menyelesaikan masalah.","distractors":["Mengganti warna keyboard.","Menambah ukuran layar.","Mengisi daya laptop.","Mempercepat koneksi Wi-Fi secara otomatis."]},{"level":2,"question":"Apa itu variable?","correct":"Tempat untuk menyimpan nilai yang dapat digunakan program.","distractors":["Nama folder Windows.","Tombol pada keyboard.","Jenis kabel USB.","Ukuran font di editor."]},{"level":2,"question":"Apa yang dimaksud dengan syntax?","correct":"Aturan penulisan kode yang harus dipatuhi oleh bahasa pemrograman.","distractors":["Nama akun media sosial.","Kecepatan prosesor.","Warna tema editor.","Jenis file gambar."]},{"level":3,"question":"Apa itu bug dalam program?","correct":"Kesalahan yang menyebabkan program bekerja tidak sesuai harapan.","distractors":["Fitur untuk mempercepat komputer.","Nama bahasa pemrograman.","Jenis monitor.","Tanda bahwa internet sedang cepat."]},{"level":3,"question":"Apa yang dilakukan debugging?","correct":"Mencari dan memperbaiki penyebab kesalahan pada program.","distractors":["Menghapus semua file proyek.","Mengganti wallpaper.","Menaikkan volume speaker.","Membuat komputer menjadi lebih berat."]},{"level":4,"question":"Apa kegunaan version control seperti Git?","correct":"Mencatat dan mengelola perubahan pada kode dari waktu ke waktu.","distractors":["Menggambar ikon aplikasi.","Membersihkan layar monitor.","Mengganti baterai laptop.","Mencetak kode ke kertas."]},{"level":4,"question":"Apa itu API?","correct":"Aturan dan antarmuka agar satu software dapat berkomunikasi dengan software lain.","distractors":["Alat untuk membersihkan keyboard.","Jenis monitor.","Format gambar.","Nama antivirus."]},{"level":5,"question":"Kalau program error lalu programmer langsung menyalahkan keyboard, apa yang paling tepat dilakukan?","correct":"Periksa pesan error dan kode program terlebih dahulu.","distractors":["Pukul keyboard agar cepat.","Ganti wallpaper lalu coba lagi.","Matikan Wi-Fi dan tunggu.","Cetak semua kode ke kertas."]},{"level":5,"question":"Apa alat yang biasanya dipakai programmer untuk menulis dan menguji kode?","correct":"Code editor atau IDE.","distractors":["Kalkulator meja saja.","Pemutar musik.","Aplikasi kamera.","Pembuka file PDF."]}]},"html":{"name":"HTML","short":"Struktur dan isi halaman","icon":"HTML","questions":[{"level":1,"question":"HTML digunakan terutama untuk apa?","correct":"Menyusun struktur dan isi halaman web.","distractors":["Mengatur kecepatan kipas laptop.","Mengedit audio.","Menggambar model 3D.","Mengelola jaringan Wi-Fi."]},{"level":1,"question":"Tag <h1> biasanya digunakan untuk apa?","correct":"Membuat judul utama pada halaman.","distractors":["Membuat tombol mati.","Memutar musik otomatis.","Menghapus gambar.","Menyimpan database."]},{"level":2,"question":"Tag <a> digunakan untuk apa?","correct":"Membuat tautan atau link.","distractors":["Membuat tabel database.","Mengubah warna layar.","Menjalankan server.","Mengompres gambar."]},{"level":2,"question":"Atribut href pada <a> berisi apa?","correct":"Alamat tujuan link.","distractors":["Ukuran font.","Warna background.","Jumlah kolom.","Nama database."]},{"level":3,"question":"Tag <img> digunakan untuk apa?","correct":"Menampilkan gambar pada halaman.","distractors":["Membuat password.","Menyimpan nilai JavaScript.","Menjalankan SQL.","Membuat server."]},{"level":3,"question":"Apa fungsi atribut alt pada gambar?","correct":"Memberikan teks alternatif yang membantu ketika gambar tidak terlihat atau dibaca oleh pembaca layar.","distractors":["Membuat gambar bergerak.","Mengubah gambar menjadi video.","Mengatur kecepatan internet.","Menghapus gambar setelah dibuka."]},{"level":4,"question":"Tag <form> digunakan untuk apa?","correct":"Mengumpulkan input dari pengguna.","distractors":["Mengatur posisi CPU.","Mengganti nama file.","Menyimpan foto ke wallpaper.","Mematikan browser."]},{"level":4,"question":"Apa yang dimaksud semantic HTML?","correct":"Menggunakan elemen sesuai makna dan tujuan kontennya.","distractors":["Menggunakan warna sebanyak mungkin.","Menulis semua kode dalam satu baris.","Menghapus semua atribut.","Membuat semua elemen menjadi gambar."]},{"level":5,"question":"Kalau ingin membuat tombol yang bisa diklik tanpa JavaScript rumit, elemen yang tepat adalah?","correct":"<button>","distractors":["<br>","<meta>","<title>","<head>"]},{"level":5,"question":"Kalau programmer lupa menutup tag yang memang membutuhkan penutup, masalah yang mungkin terjadi adalah?","correct":"Struktur HTML dapat menjadi tidak sesuai dan browser memperbaikinya dengan cara yang tidak selalu kita harapkan.","distractors":["Monitor langsung mati.","Database otomatis terhapus.","Wi-Fi berubah password.","CPU bertambah satu inti."]}]},"css":{"name":"CSS","short":"Tampilan dan tata letak web","icon":"#","questions":[{"level":1,"question":"CSS digunakan terutama untuk apa?","correct":"Mengatur tampilan, warna, jarak, dan tata letak halaman web.","distractors":["Menyimpan database.","Menjalankan server Linux.","Mengubah file audio.","Mengisi baterai laptop."]},{"level":1,"question":"Selector .card memilih elemen berdasarkan apa?","correct":"Class bernama card.","distractors":["ID bernama card.","Nama tag card.","Isi database card.","Nama file card.exe."]},{"level":2,"question":"Format dasar CSS yang benar adalah?","correct":"property: value;","distractors":["property = value;","property -> value","value : property","property(value)"]},{"level":2,"question":"Apa fungsi color: blue;?","correct":"Mengatur warna teks menjadi biru.","distractors":["Mengatur warna background menjadi biru.","Mengubah ukuran font menjadi biru.","Mengubah gambar menjadi biru.","Mengatur koneksi ke server."]},{"level":3,"question":"Apa fungsi margin?","correct":"Memberi jarak di luar batas elemen.","distractors":["Memberi jarak di dalam teks saja.","Mengubah isi HTML.","Menyimpan data pengguna.","Mengubah JavaScript menjadi HTML."]},{"level":3,"question":"Apa fungsi padding?","correct":"Memberi ruang di dalam batas elemen.","distractors":["Menghapus border.","Mengatur alamat link.","Menjalankan function.","Membuat database."]},{"level":4,"question":"Flexbox berguna terutama untuk apa?","correct":"Mengatur posisi dan hubungan elemen dalam satu dimensi baris atau kolom.","distractors":["Membuat database SQL.","Mengompres gambar.","Mengirim email.","Menjalankan Python."]},{"level":4,"question":"Media query digunakan untuk apa?","correct":"Membuat aturan CSS menyesuaikan kondisi layar, misalnya ukuran perangkat.","distractors":["Menyimpan password.","Membuat API.","Menjalankan server.","Mengubah HTML menjadi PDF."]},{"level":5,"question":"Kalau sebuah card terasa terlalu menempel dengan isi di dalamnya, properti yang biasanya perlu diperiksa adalah?","correct":"padding","distractors":["margin","z-index","opacity","cursor"]},{"level":5,"question":"Kalau website di HP melebar ke samping karena layout terlalu besar, apa yang perlu diperiksa terlebih dahulu?","correct":"Lebar elemen dan aturan responsive seperti width, max-width, grid, atau overflow.","distractors":["Warna icon.","Nama file gambar.","Volume speaker.","Nama database."]}]},"javascript":{"name":"JavaScript","short":"Logika dan interaksi web","icon":"JS","questions":[{"level":1,"question":"JavaScript digunakan untuk apa pada web?","correct":"Menambahkan logika dan interaksi pada halaman.","distractors":["Menggantikan kabel charger.","Mencetak dokumen otomatis.","Mengatur suhu CPU.","Membuat monitor."]},{"level":1,"question":"Apa fungsi console.log()?","correct":"Menampilkan nilai atau pesan ke console browser.","distractors":["Menampilkan pesan ke printer.","Menghapus file.","Membuka database desktop.","Mengubah warna layar."]},{"level":2,"question":"Apa kegunaan let?","correct":"Mendeklarasikan variable yang nilainya dapat diubah.","distractors":["Membuat class HTML.","Membuat database.","Membuat CSS selector.","Menyimpan file gambar."]},{"level":2,"question":"Apa kegunaan const?","correct":"Mendeklarasikan variable yang binding-nya tidak dapat di-assign ulang.","distractors":["Membuat link HTML.","Membuat server Python.","Menjalankan SQL.","Mengubah browser menjadi IDE."]},{"level":3,"question":"Apa itu function dalam JavaScript?","correct":"Blok kode yang dapat dipanggil untuk menjalankan tugas tertentu.","distractors":["Nama file CSS.","Jenis database.","Warna background.","Alamat server."]},{"level":3,"question":"Apa arti ===?","correct":"Membandingkan nilai dan tipe data tanpa melakukan konversi tipe.","distractors":["Memberi nilai variable.","Menggabungkan string.","Membuat object baru.","Menjalankan loop."]},{"level":4,"question":"Apa itu array?","correct":"Struktur data untuk menyimpan beberapa nilai dalam satu urutan.","distractors":["Alat untuk mengedit video.","Jenis server.","Nama browser.","File gambar."]},{"level":4,"question":"Apa fungsi event click?","correct":"Menjalankan aksi ketika elemen diklik.","distractors":["Menghapus internet.","Mengubah HTML menjadi SQL.","Membuat laptop tidur.","Mengecilkan monitor."]},{"level":5,"question":"Kalau tombol tidak merespons saat diklik, hal pertama yang masuk akal diperiksa adalah?","correct":"Apakah event listener terpasang dan tidak ada error JavaScript.","distractors":["Ganti mouse tanpa cek kode.","Matikan monitor.","Hapus folder Windows.","Cetak halaman web."]},{"level":5,"question":"Kalau programmer mengetik console.log(\"Halo\") lalu berharap muncul di halaman web, apa yang perlu dipahami?","correct":"console.log menulis ke console developer, bukan ke elemen HTML secara langsung.","distractors":["console.log selalu mencetak ke printer.","console.log menghapus halaman.","console.log adalah CSS.","console.log hanya bekerja di SQL."]}]},"python":{"name":"Python","short":"Bahasa serbaguna yang mudah dibaca","icon":"PY","questions":[{"level":1,"question":"Python adalah bahasa pemrograman yang terkenal karena apa?","correct":"Sintaksnya relatif mudah dibaca dan banyak digunakan untuk berbagai kebutuhan.","distractors":["Hanya bisa dipakai untuk CSS.","Hanya berjalan di browser.","Tidak bisa membuat function.","Hanya untuk mengedit foto."]},{"level":1,"question":"Apa fungsi print() di Python?","correct":"Menampilkan nilai atau pesan ke output.","distractors":["Menghapus variable.","Membuat folder.","Mengubah CSS.","Menginstall Python."]},{"level":2,"question":"Apa yang digunakan untuk menyimpan nilai dalam Python?","correct":"Variable.","distractors":["Tag.","Selector.","Query.","Pixel."]},{"level":2,"question":"Apa kata kunci untuk membuat function di Python?","correct":"def","distractors":["func","function","method","lambda"]},{"level":3,"question":"Apa kegunaan if?","correct":"Menjalankan blok kode berdasarkan kondisi.","distractors":["Mengulang file terus-menerus tanpa kondisi.","Menghapus program.","Membuat folder.","Mengubah warna terminal."]},{"level":3,"question":"Apa kegunaan list?","correct":"Menyimpan beberapa nilai dalam satu koleksi yang berurutan dan dapat diubah.","distractors":["Membuat database server.","Menjalankan CSS.","Mengubah Python menjadi Java.","Mematikan program."]},{"level":4,"question":"Apa fungsi import?","correct":"Memakai module atau library dari bagian lain program.","distractors":["Menghapus module.","Mengubah file menjadi gambar.","Menutup terminal.","Membuat kabel data."]},{"level":4,"question":"Apa arti indentation pada blok Python?","correct":"Jarak menjorok ke dalam yang menunjukkan struktur blok kode.","distractors":["Warna teks.","Nama variable.","Jenis database.","Kecepatan CPU."]},{"level":5,"question":"Kalau lupa indentation setelah if, apa yang kemungkinan terjadi?","correct":"Python dapat menghasilkan error karena struktur bloknya tidak valid.","distractors":["Monitor mati.","Wi-Fi terputus permanen.","Database langsung hilang.","Keyboard berubah layout."]},{"level":5,"question":"Kalau programmer ingin tahu berapa banyak item dalam list, fungsi yang umum dipakai adalah?","correct":"len()","distractors":["count()","size()","total()","items()"]}]},"typescript":{"name":"TypeScript","short":"JavaScript dengan sistem tipe","icon":"TS","questions":[{"level":1,"question":"TypeScript pada dasarnya adalah apa?","correct":"Superset JavaScript yang menambahkan fitur seperti static type checking.","distractors":["Versi CSS.","Database server.","Sistem operasi.","Bahasa markup."]},{"level":1,"question":"Apa arti let age: number = 18;?","correct":"age adalah variable yang diberi tipe number dan nilai awal 18.","distractors":["age adalah CSS selector.","age adalah HTML tag.","age adalah database.","age adalah function tanpa nilai."]},{"level":2,"question":"Apa fungsi type annotation?","correct":"Memberi informasi tipe pada nilai atau variable agar kode lebih mudah diperiksa.","distractors":["Mengubah warna terminal.","Membuat gambar.","Mengatur jaringan.","Menghapus error browser otomatis."]},{"level":2,"question":"Apa kegunaan interface?","correct":"Mendefinisikan bentuk atau struktur object yang diharapkan.","distractors":["Menjalankan database.","Mengganti CSS.","Membuat folder.","Memutar audio."]},{"level":3,"question":"Apa itu union type, misalnya string | number?","correct":"Nilai dapat berupa salah satu dari beberapa tipe yang ditentukan.","distractors":["Nilai harus selalu boolean.","Nilai tidak boleh dipakai.","Nilai hanya boleh object.","Nilai otomatis menjadi array."]},{"level":3,"question":"Mengapa TypeScript perlu dikompilasi untuk browser?","correct":"Karena browser umumnya menjalankan JavaScript, sehingga TypeScript perlu diubah menjadi JavaScript.","distractors":["Karena browser hanya mengenal SQL.","Karena HTML harus dihapus.","Karena CSS tidak bisa berjalan.","Karena TypeScript adalah gambar."]},{"level":4,"question":"Apa kegunaan generic seperti Array<string>?","correct":"Membuat struktur atau function yang tetap dapat dipakai dengan tipe yang ditentukan.","distractors":["Mengubah array menjadi CSS.","Menghapus tipe.","Membuat server.","Mengganti compiler dengan browser."]},{"level":4,"question":"Apa manfaat utama type checking sebelum program dijalankan?","correct":"Menemukan sebagian kesalahan penggunaan tipe lebih awal.","distractors":["Menjamin tidak ada semua bug.","Menambah RAM.","Mengganti sistem operasi.","Membuat internet lebih cepat."]},{"level":5,"question":"Kalau sebuah function menerima string tetapi diberi number, apa manfaat TypeScript?","correct":"Type checker dapat memberi peringatan atau error tipe sebelum kode dijalankan.","distractors":["TypeScript akan memperbaiki nilai secara ajaib.","TypeScript akan mematikan komputer.","TypeScript akan mengubah number menjadi gambar.","TypeScript akan membuat database."]},{"level":5,"question":"Kenapa TypeScript sering dipakai pada proyek besar?","correct":"Tipe membantu membuat struktur kode lebih jelas dan lebih mudah dirawat.","distractors":["Karena tidak perlu JavaScript sama sekali di browser.","Karena tidak bisa memakai function.","Karena hanya untuk desain.","Karena tidak memiliki compiler."]}]},"java":{"name":"Java","short":"Aplikasi dan backend","icon":"JAVA","questions":[{"level":1,"question":"Apa method awal yang umum dipakai untuk menjalankan aplikasi Java sederhana?","correct":"main","distractors":["start","run","begin","boot"]},{"level":1,"question":"Apa fungsi System.out.println()?","correct":"Menampilkan teks ke console dan berpindah baris.","distractors":["Membuat database.","Menggambar UI.","Menghapus class.","Mengubah CSS."]},{"level":2,"question":"Apa itu class di Java?","correct":"Cetak biru untuk object yang berisi data dan method.","distractors":["File gambar.","Jenis database.","Tag HTML.","Perintah SQL."]},{"level":2,"question":"Apa tipe data untuk bilangan bulat sederhana di Java?","correct":"int","distractors":["integer32","num","whole","longtext"]},{"level":3,"question":"Apa yang dilakukan keyword new?","correct":"Membuat instance object dari class atau struktur tertentu.","distractors":["Menghapus object.","Mengubah string menjadi CSS.","Membuat SQL query.","Mengganti JVM."]},{"level":3,"question":"Apa yang dimaksud String di Java?","correct":"Tipe object yang digunakan untuk menyimpan teks.","distractors":["Tipe untuk warna.","Tipe database.","Nama method wajib.","Jenis file."]},{"level":4,"question":"Apa itu JVM?","correct":"Mesin virtual yang menjalankan bytecode Java.","distractors":["Editor kode.","Database.","Browser.","Sistem file."]},{"level":4,"question":"Apa kegunaan package?","correct":"Mengelompokkan class dan mengatur namespace.","distractors":["Mempercepat Wi-Fi.","Mengubah Java menjadi HTML.","Menghapus object.","Mematikan compiler."]},{"level":5,"question":"Kalau class Java public bernama Main, nama file sumbernya biasanya?","correct":"Main.java","distractors":["main.txt","Main.js","Main.class.javax","JavaMain.html"]},{"level":5,"question":"Kenapa Java memakai tipe data yang jelas pada banyak variable?","correct":"Agar compiler dapat memahami dan memeriksa jenis nilai yang dipakai.","distractors":["Agar font berubah.","Agar monitor lebih terang.","Agar browser membaca CSS.","Agar file otomatis dicetak."]}]},"c":{"name":"C","short":"Dasar sistem dan software berperforma tinggi","icon":"C","questions":[{"level":1,"question":"Bahasa C dikenal banyak digunakan untuk apa?","correct":"Sistem, embedded, dan software yang membutuhkan kontrol sumber daya dekat dengan mesin.","distractors":["Hanya desain web.","Hanya membuat presentasi.","Hanya mengedit gambar.","Hanya membuat database online."]},{"level":1,"question":"Apa fungsi printf()?","correct":"Menampilkan teks atau nilai ke output.","distractors":["Membuat pointer.","Menghapus file.","Menjalankan browser.","Mengubah HTML."]},{"level":2,"question":"Apa fungsi main() pada program C?","correct":"Menjadi titik masuk eksekusi program.","distractors":["Membuat database.","Membuat class.","Mengatur CSS.","Menyimpan gambar."]},{"level":2,"question":"Apa arti int?","correct":"Tipe data bilangan bulat.","distractors":["Tipe gambar.","Tipe string.","Tipe HTML.","Tipe file."]},{"level":3,"question":"Apa itu pointer?","correct":"Variable yang menyimpan alamat memori.","distractors":["Variable yang selalu menyimpan teks.","Nama function.","Jenis loop.","File header."]},{"level":3,"question":"Apa fungsi & pada &score ketika dipakai dengan scanf?","correct":"Mengambil alamat variable agar scanf dapat menulis nilai ke tempat tersebut.","distractors":["Menggandakan variable.","Menutup program.","Membuat string.","Mengubah tipe data."]},{"level":4,"question":"Apa fungsi #include <stdio.h>?","correct":"Memasukkan deklarasi dari standard input/output library.","distractors":["Menghapus compiler.","Menjalankan SQL.","Membuat HTML.","Mengubah pointer menjadi array."]},{"level":4,"question":"Apa kegunaan return 0; pada main?","correct":"Mengakhiri main dengan kode status sukses 0.","distractors":["Mencetak angka.","Membuat pointer.","Membuka browser.","Membuat class."]},{"level":5,"question":"Kalau programmer lupa menambahkan semicolon pada statement yang membutuhkannya, apa yang biasanya terjadi?","correct":"Compiler dapat melaporkan syntax error.","distractors":["Monitor meledak.","Program otomatis memperbaikinya.","Wi-Fi berganti jaringan.","File menjadi gambar."]},{"level":5,"question":"Kenapa C bisa terasa lebih dekat dengan mesin dibanding bahasa tingkat lebih tinggi?","correct":"C memberi kontrol lebih langsung terhadap memory dan representasi data tertentu.","distractors":["Karena C hanya punya satu variable.","Karena C tidak memakai compiler.","Karena C adalah HTML.","Karena C selalu berjalan di browser."]}]},"cpp":{"name":"C++","short":"Software, game, dan performa tinggi","icon":"C++","questions":[{"level":1,"question":"C++ merupakan pengembangan dari bahasa apa?","correct":"C","distractors":["Java","Python","Ruby","SQL"]},{"level":1,"question":"Apa fungsi std::cout?","correct":"Menampilkan data ke output console.","distractors":["Membaca file gambar.","Menghapus object.","Membuat tabel SQL.","Menjalankan HTML."]},{"level":2,"question":"Apa fungsi std::cin?","correct":"Membaca input dari standard input.","distractors":["Mencetak gambar.","Mengubah CSS.","Membuat class otomatis.","Menghapus memory."]},{"level":2,"question":"Apa itu class di C++?","correct":"Cetak biru untuk membuat object dan mendefinisikan data serta function.","distractors":["Jenis file gambar.","Database.","Tag HTML.","Nama compiler."]},{"level":3,"question":"Apa kegunaan std::vector?","correct":"Menyimpan kumpulan elemen dengan ukuran yang dapat berubah.","distractors":["Membuat server.","Menjalankan SQL.","Mengubah teks menjadi audio.","Mengatur CSS."]},{"level":3,"question":"Apa arti reference seperti int& x?","correct":"x menjadi alias untuk object atau variable lain.","distractors":["x selalu menjadi pointer null.","x menjadi string.","x menjadi array otomatis.","x menjadi class."]},{"level":4,"question":"Apa manfaat RAII pada C++?","correct":"Mengaitkan pengelolaan resource dengan lifetime object.","distractors":["Mengubah HTML menjadi C++.","Menghapus semua constructor.","Membuat GPU lebih cepat otomatis.","Mengganti compiler dengan browser."]},{"level":4,"question":"Apa itu template?","correct":"Mekanisme untuk membuat kode yang dapat bekerja dengan berbagai tipe.","distractors":["Jenis database.","File konfigurasi browser.","Selector CSS.","Program antivirus."]},{"level":5,"question":"Kenapa C++ sering dipakai untuk game dan software performa tinggi?","correct":"Karena memberi kontrol dan performa yang baik dengan fitur pemrograman tingkat tinggi.","distractors":["Karena tidak membutuhkan compiler.","Karena hanya berjalan di HTML.","Karena tidak memiliki object.","Karena hanya bisa membuat gambar."]},{"level":5,"question":"Kalau programmer menulis std::cout << \"Halo\"; dan tidak ada error compile, hasil utamanya adalah?","correct":"Teks Halo muncul di console.","distractors":["File HTML terbuka.","Database dibuat.","Browser tertutup.","Monitor berubah resolusi."]}]},"csharp":{"name":"C#","short":"Aplikasi .NET dan game","icon":"C#","questions":[{"level":1,"question":"C# banyak digunakan dalam ekosistem apa?","correct":".NET","distractors":["JVM saja","PHP only","Ruby on Rails only","SQL Server saja"]},{"level":1,"question":"Apa fungsi Console.WriteLine()?","correct":"Menampilkan teks ke console dan berpindah baris.","distractors":["Membuat database.","Mengatur CSS.","Menjalankan HTML.","Membuat game otomatis."]},{"level":2,"question":"Apa fungsi var dalam C#?","correct":"Membiarkan compiler menentukan tipe variable dari nilai yang diberikan.","distractors":["Membuat variable tanpa tipe sama sekali.","Membuat class otomatis.","Menjalankan SQL.","Mengubah object menjadi HTML."]},{"level":2,"question":"Apa itu class di C#?","correct":"Cetak biru untuk object dan perilakunya.","distractors":["File gambar.","Tag HTML.","Query SQL.","Nama namespace wajib."]},{"level":3,"question":"Apa itu property seperti Name { get; set; }?","correct":"Cara terstruktur untuk membaca dan mengubah data milik object.","distractors":["Jenis loop.","Jenis database.","Nama compiler.","Selector CSS."]},{"level":3,"question":"Apa itu List<T>?","correct":"Kumpulan elemen yang dapat menyimpan beberapa nilai dengan tipe tertentu.","distractors":["Satu angka saja.","Gambar vector.","Satu SQL query.","File konfigurasi."]},{"level":4,"question":"Apa fungsi using System;?","correct":"Mengimpor namespace agar tipe di dalamnya dapat digunakan dengan nama lebih singkat.","distractors":["Menjalankan server.","Menghapus namespace.","Membuat CSS.","Mengubah C# menjadi Java."]},{"level":4,"question":"C# sering dipakai pada Unity untuk apa?","correct":"Menulis script yang mengatur perilaku object dan gameplay.","distractors":["Membuat database SQL otomatis.","Mengedit foto.","Menjadi sistem operasi.","Menulis HTML saja."]},{"level":5,"question":"Apa yang dimaksud async/await di C# secara sederhana?","correct":"Cara menulis operasi asynchronous dengan alur yang lebih mudah dibaca.","distractors":["Cara menggambar icon.","Cara mengganti font.","Cara membuat class tanpa object.","Cara menghapus thread."]},{"level":5,"question":"Kalau Console.WriteLine(2 + 3); dijalankan, apa hasilnya?","correct":"5","distractors":["23","\"2 + 3\"","Error selalu","2*3"]}]},"php":{"name":"PHP","short":"Website dan backend","icon":"PHP","questions":[{"level":1,"question":"PHP paling umum digunakan untuk apa?","correct":"Membangun website dan aplikasi backend.","distractors":["Mengatur hardware motherboard.","Membuat CSS saja.","Mengedit video.","Membuat sistem operasi desktop saja."]},{"level":1,"question":"Bagaimana variable sederhana ditulis di PHP?","correct":"$nama = \"Budi\";","distractors":["nama = \"Budi\";","var nama = \"Budi\";","let nama = \"Budi\";","string nama = \"Budi\";"]},{"level":2,"question":"Apa fungsi echo di PHP?","correct":"Menampilkan output.","distractors":["Membuat database.","Menghapus session.","Menyusun CSS.","Menjalankan Java."]},{"level":2,"question":"Tag pembuka PHP yang umum adalah?","correct":"<?php","distractors":["<php>","<?","<script php>","<server>"]},{"level":3,"question":"Apa fungsi function di PHP?","correct":"Membuat blok kode yang dapat dipanggil untuk tugas tertentu.","distractors":["Membuat HTML tag otomatis.","Menghapus file PHP.","Membuat database tanpa query.","Mengubah PHP menjadi CSS."]},{"level":3,"question":"Apa kegunaan $_POST?","correct":"Mengambil data POST dari request HTTP.","distractors":["Membaca warna CSS.","Mengambil foto kamera.","Mengubah database menjadi gambar.","Membuat class."]},{"level":4,"question":"Apa itu session di PHP?","correct":"Mekanisme untuk menyimpan data pengguna di sisi server antar-request.","distractors":["Jenis file gambar.","Selector CSS.","Nama browser.","Perintah SQL khusus."]},{"level":4,"question":"Apa kegunaan PDO?","correct":"Mengakses database dengan API yang konsisten dan mendukung prepared statement.","distractors":["Membuat UI CSS.","Menjalankan JavaScript di browser.","Mengedit audio.","Membuat HTML tag."]},{"level":5,"question":"Kenapa prepared statement penting saat membuat query database?","correct":"Membantu mencegah SQL injection ketika parameter dipisahkan dari SQL.","distractors":["Membuat query lebih berwarna.","Mengubah PHP menjadi Python.","Menambah RAM.","Menghapus database."]},{"level":5,"question":"Kalau echo 10 + 5; dijalankan, hasil utamanya adalah?","correct":"15","distractors":["105","10 + 5","Error selalu","\"15\" tanpa menghitung"]}]},"go":{"name":"Go","short":"Server, backend, dan cloud","icon":"GO","questions":[{"level":1,"question":"Apa nama package untuk program executable Go sederhana?","correct":"main","distractors":["app","start","program","server"]},{"level":1,"question":"Apa fungsi fmt.Println()?","correct":"Menampilkan nilai ke output dengan baris baru.","distractors":["Membuat database.","Menghapus goroutine.","Mengatur CSS.","Mengubah Go menjadi HTML."]},{"level":2,"question":"Apa arti := di Go?","correct":"Deklarasi variable sekaligus memberikan nilai dengan type inference.","distractors":["Membandingkan dua nilai.","Menjalankan SQL.","Membuat class.","Menutup function."]},{"level":2,"question":"Apa keyword untuk membuat function di Go?","correct":"func","distractors":["function","def","fnc","method"]},{"level":3,"question":"Apa itu struct di Go?","correct":"Tipe data yang mengelompokkan beberapa field dalam satu nilai.","distractors":["Jenis loop.","Database.","Tag HTML.","Nama compiler."]},{"level":3,"question":"Apa kegunaan goroutine?","correct":"Menjalankan function secara concurrent dan ringan di Go.","distractors":["Membuat gambar.","Menghapus error.","Menjalankan CSS.","Mengganti OS."]},{"level":4,"question":"Apa itu channel di Go?","correct":"Mekanisme untuk berkomunikasi dan sinkronisasi antar goroutine.","distractors":["Jenis database.","File gambar.","Selector CSS.","Compiler flag."]},{"level":4,"question":"Apa fungsi defer?","correct":"Menjadwalkan pemanggilan function sampai function pembungkus selesai.","distractors":["Mengulang forever.","Menghapus variable.","Membuat class.","Menghentikan compiler."]},{"level":5,"question":"Kenapa Go sering dipakai pada backend dan cloud?","correct":"Tooling sederhana, concurrency, dan deployment binary mendukung layanan server.","distractors":["Karena Go hanya bisa membuat UI.","Karena tidak punya compiler.","Karena selalu berjalan di browser.","Karena hanya untuk database."]},{"level":5,"question":"Kalau fmt.Println(2 + 3) dijalankan, hasilnya adalah?","correct":"5","distractors":["23","2 + 3","Error selalu","6"]}]},"rust":{"name":"Rust","short":"Sistem dan software berperforma tinggi","icon":"RUST","questions":[{"level":1,"question":"Apa fungsi fn main() pada Rust?","correct":"Menjadi titik masuk program executable.","distractors":["Membuat database.","Menjalankan CSS.","Membuat class Java.","Membuka browser."]},{"level":1,"question":"Apa fungsi println!()?","correct":"Menampilkan teks atau nilai ke output dengan newline.","distractors":["Membuat file HTML.","Menghapus memory.","Menjalankan SQL.","Mengubah variable menjadi pointer."]},{"level":2,"question":"Apa arti let mut score = 10;?","correct":"Membuat variable score yang nilainya boleh diubah.","distractors":["Membuat constant.","Membuat class.","Membuat string HTML.","Membuat database."]},{"level":2,"question":"Apa konsep ownership di Rust?","correct":"Aturan tentang siapa yang memiliki dan bertanggung jawab atas suatu nilai di memory.","distractors":["Sistem penamaan class.","Format file project.","Jenis loop.","Nama compiler."]},{"level":3,"question":"Apa arti &value pada Rust?","correct":"Membuat reference atau pinjaman ke value tanpa mengambil ownership.","distractors":["Menghapus value.","Menggandakan binary.","Mengubah string menjadi array.","Membuat database."]},{"level":3,"question":"Apa itu Vec<T>?","correct":"Kumpulan elemen yang ukurannya dapat bertambah dan bertipe T.","distractors":["Satu string.","Jenis thread.","File konfigurasi.","HTML element."]},{"level":4,"question":"Apa kegunaan Result<T, E>?","correct":"Mewakili hasil yang bisa sukses (Ok) atau gagal (Err).","distractors":["Menyimpan warna.","Membuat class UI.","Menjalankan CSS.","Mengganti compiler."]},{"level":4,"question":"Apa fungsi match?","correct":"Mencocokkan nilai dengan beberapa pola dan menjalankan cabang yang sesuai.","distractors":["Menghapus value.","Membuat server.","Mengatur CSS.","Mengubah Rust menjadi HTML."]},{"level":5,"question":"Apa alat utama Rust untuk mengelola project dan dependency?","correct":"Cargo","distractors":["NPM","Maven","Composer","Bundler"]},{"level":5,"question":"Kenapa Rust terkenal untuk software performa tinggi?","correct":"Rust menggabungkan performa rendah-level dengan pemeriksaan memory safety pada compile time.","distractors":["Karena Rust tidak memakai compiler.","Karena hanya untuk web design.","Karena semua program Rust berjalan di browser.","Karena Rust tidak punya tipe data."]}]},"kotlin":{"name":"Kotlin","short":"JVM dan Android","icon":"KT","questions":[{"level":1,"question":"Keyword untuk membuat function di Kotlin adalah?","correct":"fun","distractors":["def","function","fn","func"]},{"level":1,"question":"Apa fungsi println()?","correct":"Menampilkan teks atau nilai ke console dengan baris baru.","distractors":["Membuat database.","Mengatur CSS.","Menghapus object.","Membuka browser."]},{"level":2,"question":"Apa perbedaan val dan var?","correct":"val tidak dapat di-assign ulang, sedangkan var dapat diubah.","distractors":["Keduanya selalu sama.","val untuk function, var untuk class.","var hanya untuk string.","val hanya untuk database."]},{"level":2,"question":"Apa arti String?","correct":"Tipe data untuk teks.","distractors":["Tipe angka.","Tipe boolean.","Jenis class wajib.","Nama package."]},{"level":3,"question":"Apa tanda ? pada String? seperti String??","correct":"Menandai bahwa suatu tipe boleh memiliki nilai null.","distractors":["Membuat comment.","Menjalankan loop.","Membuat array.","Menghapus value."]},{"level":3,"question":"Apa itu data class?","correct":"Class yang dirancang untuk menyimpan data dan mendapat beberapa fungsi bawaan berguna.","distractors":["Class untuk CSS.","Class database.","Class tanpa property.","Class khusus browser."]},{"level":4,"question":"Apa kegunaan when?","correct":"Memilih cabang berdasarkan nilai atau kondisi dengan sintaks yang rapi.","distractors":["Membuat object.","Menjalankan SQL.","Mengubah Java menjadi Kotlin.","Membuat UI otomatis."]},{"level":4,"question":"Kotlin banyak digunakan pada Android untuk apa?","correct":"Membangun aplikasi Android dan menulis logic aplikasi.","distractors":["Mengatur hardware BIOS saja.","Mengedit foto.","Membuat website tanpa HTML.","Mengelola kabel jaringan."]},{"level":5,"question":"Apa keuntungan null-safety di Kotlin?","correct":"Compiler membantu mendeteksi banyak kemungkinan null sebelum runtime.","distractors":["Menjamin semua bug hilang.","Membuat internet lebih cepat.","Menghapus semua object.","Mengubah Kotlin menjadi SQL."]},{"level":5,"question":"Kalau val score = 80, apakah score dapat diisi lagi dengan 90?","correct":"Tidak, karena val tidak bisa di-assign ulang.","distractors":["Ya selalu bisa.","Hanya jika memakai println.","Hanya jika memakai CSS.","Hanya jika database aktif."]}]},"swift":{"name":"Swift","short":"Aplikasi Apple dan iOS","icon":"SWIFT","questions":[{"level":1,"question":"Swift banyak digunakan untuk membangun aplikasi pada platform apa?","correct":"Ekosistem Apple seperti iOS dan macOS.","distractors":["Android saja.","PHP hosting.","Linux kernel saja.","SQL server."]},{"level":1,"question":"Apa fungsi print()?","correct":"Menampilkan teks atau nilai ke output.","distractors":["Membuat database.","Mengubah CSS.","Membuat HTTP server.","Menghapus variable."]},{"level":2,"question":"Apa perbedaan let dan var di Swift?","correct":"let tidak dapat diubah setelah diberi nilai, sedangkan var dapat diubah.","distractors":["Keduanya sama.","let untuk class, var untuk function.","var hanya untuk string.","let hanya untuk array."]},{"level":2,"question":"Apa itu optional?","correct":"Nilai yang dapat berisi nilai atau nil.","distractors":["Nilai yang selalu ada.","File konfigurasi.","Jenis loop.","Database."]},{"level":3,"question":"Apa keyword untuk membuat function Swift?","correct":"func","distractors":["def","fun","fn","function"]},{"level":3,"question":"Apa kegunaan struct di Swift?","correct":"Mendefinisikan tipe nilai yang mengelompokkan data dan method.","distractors":["Membuat database.","Menjalankan CSS.","Membuat query SQL.","Mengedit gambar."]},{"level":4,"question":"Apa fungsi if let?","correct":"Membuka nilai optional yang tidak nil dan membuat nilai ter-unwrapped di dalam blok.","distractors":["Membuat loop.","Menghapus optional.","Mengubah string menjadi CSS.","Menjalankan server."]},{"level":4,"question":"Apa itu SwiftUI?","correct":"Framework deklaratif untuk membangun antarmuka pengguna Apple.","distractors":["Database.","Compiler C.","Browser.","Package manager Java."]},{"level":5,"question":"Mengapa optional penting di Swift?","correct":"Untuk membuat kemungkinan tidak adanya nilai menjadi bagian yang eksplisit dalam tipe.","distractors":["Agar semua variable otomatis terisi.","Agar CPU lebih cepat.","Agar HTML bisa berjalan.","Agar database tidak perlu schema."]},{"level":5,"question":"Kalau let score = 80 kemudian score = 90, apa yang terjadi?","correct":"Compiler menolak karena let tidak dapat diubah.","distractors":["Nilai berubah menjadi 90.","Program mencetak 90 otomatis.","Swift membuat variable baru.","Database menyimpan 90."]}]},"dart":{"name":"Dart","short":"Bahasa utama Flutter","icon":"DART","questions":[{"level":1,"question":"Dart paling dikenal digunakan bersama framework apa?","correct":"Flutter","distractors":["React","Laravel","Spring","Unity"]},{"level":1,"question":"Apa fungsi void main()?","correct":"Menjadi titik masuk program Dart.","distractors":["Membuat database.","Menjalankan CSS.","Membuat class.","Mengubah HTML."]},{"level":2,"question":"Apa fungsi print()?","correct":"Menampilkan teks atau nilai ke console.","distractors":["Membuat widget.","Menghapus variable.","Mengubah SQL.","Membuka browser."]},{"level":2,"question":"Apa perbedaan var dan final?","correct":"var variable dapat diberi nilai baru, sedangkan final hanya dapat di-set sekali.","distractors":["Keduanya hanya untuk string.","final bisa diubah terus.","var hanya untuk database.","Keduanya adalah function."]},{"level":3,"question":"Apa itu Future di Dart?","correct":"Nilai yang tersedia di masa depan, biasanya dari operasi asynchronous.","distractors":["Jenis widget gambar.","Database.","CSS property.","Loop."]},{"level":3,"question":"Apa fungsi async dan await?","correct":"Memudahkan penulisan operasi asynchronous secara berurutan dan mudah dibaca.","distractors":["Membuat UI berwarna.","Menghapus Future.","Mengubah Dart menjadi SQL.","Membuat class otomatis."]},{"level":4,"question":"Apa itu List<String>?","correct":"List yang berisi elemen bertipe String.","distractors":["List yang hanya boleh angka.","Class database.","Selector CSS.","Jenis function."]},{"level":4,"question":"Apa tujuan null safety di Dart?","correct":"Membantu membedakan nilai yang boleh null dan yang tidak.","distractors":["Menghapus semua null saat runtime.","Mempercepat Wi-Fi.","Membuat widget otomatis.","Mengubah Dart menjadi Java."]},{"level":5,"question":"Apa fungsi widget pada Flutter secara sederhana?","correct":"Mewakili bagian dari antarmuka pengguna dan perilakunya.","distractors":["Menyimpan SQL schema.","Menjadi compiler Dart.","Mengganti sistem operasi.","Membuat API tanpa server."]},{"level":5,"question":"Kalau print(2 + 3) dijalankan, apa hasilnya?","correct":"5","distractors":["23","2 + 3","Error selalu","6"]}]},"ruby":{"name":"Ruby","short":"Bahasa yang fokus pada kesederhanaan dan produktivitas","icon":"RB","questions":[{"level":1,"question":"Apa fungsi puts di Ruby?","correct":"Menampilkan nilai ke output dan biasanya menambahkan baris baru.","distractors":["Menghapus object.","Membuat CSS.","Menjalankan SQL.","Membuat database."]},{"level":1,"question":"Bagaimana variable sederhana ditulis di Ruby?","correct":"nama = \"Budi\"","distractors":["let nama = \"Budi\";","var nama = \"Budi\";","string nama = \"Budi\";","const nama = \"Budi\";"]},{"level":2,"question":"Apa keyword untuk membuat method di Ruby?","correct":"def","distractors":["func","function","method","fn"]},{"level":2,"question":"Apa itu Array di Ruby?","correct":"Kumpulan nilai yang tersusun dalam urutan.","distractors":["Database.","Class wajib.","File konfigurasi.","Selector CSS."]},{"level":3,"question":"Apa itu Hash di Ruby?","correct":"Kumpulan pasangan key dan value.","distractors":["List angka saja.","Jenis loop.","Database SQL.","Tag HTML."]},{"level":3,"question":"Apa kegunaan each?","correct":"Mengulangi blok untuk setiap item pada collection.","distractors":["Membuat class.","Menghapus data.","Menjalankan browser.","Mengubah CSS."]},{"level":4,"question":"Apa itu class di Ruby?","correct":"Cetak biru object yang dapat memiliki state dan behavior.","distractors":["File gambar.","Query SQL.","Compiler.","Tag HTML."]},{"level":4,"question":"Apa fungsi require?","correct":"Memuat file atau library yang diperlukan.","distractors":["Membuat variable.","Menutup program.","Membuat database.","Mengubah object menjadi JSON otomatis."]},{"level":5,"question":"Apa yang dimaksud Gem dalam ekosistem Ruby?","correct":"Paket library Ruby yang dapat dipasang dan digunakan kembali.","distractors":["Jenis variable.","Format gambar.","Tag HTML.","SQL table."]},{"level":5,"question":"Kalau puts 2 + 3 dijalankan, apa hasilnya?","correct":"5","distractors":["23","2 + 3","Error selalu","6"]}]},"sql":{"name":"SQL","short":"Bahasa untuk mengelola data database","icon":"SQL","questions":[{"level":1,"question":"SQL digunakan untuk apa?","correct":"Mengelola dan mengambil data dari database relasional.","distractors":["Mengatur warna website.","Mengedit video.","Membuat animasi CSS.","Menjalankan Python."]},{"level":1,"question":"Apa fungsi SELECT?","correct":"Mengambil data dari tabel.","distractors":["Menghapus tabel.","Membuat user OS.","Mengubah CSS.","Menginstall database."]},{"level":2,"question":"Apa fungsi WHERE?","correct":"Menyaring baris berdasarkan kondisi.","distractors":["Mengurutkan kolom tanpa syarat.","Membuat database.","Menghapus semua tabel.","Membuat CSS."]},{"level":2,"question":"Apa fungsi INSERT?","correct":"Menambahkan data baru ke tabel.","distractors":["Mengubah struktur CSS.","Menghapus database.","Mengambil data saja.","Mengurutkan data saja."]},{"level":3,"question":"Apa fungsi UPDATE?","correct":"Mengubah data yang sudah ada.","distractors":["Membuat server.","Menghapus tabel.","Menambahkan HTML.","Menjalankan Python."]},{"level":3,"question":"Apa fungsi DELETE?","correct":"Menghapus baris data yang dipilih.","distractors":["Menampilkan data.","Membuat index otomatis.","Mengubah CSS.","Membuat table baru."]},{"level":4,"question":"Apa itu JOIN?","correct":"Menggabungkan baris dari beberapa tabel berdasarkan hubungan tertentu.","distractors":["Mengurutkan file komputer.","Membuat HTML.","Mengganti password Wi-Fi.","Menghapus database."]},{"level":4,"question":"Apa fungsi GROUP BY?","correct":"Mengelompokkan baris berdasarkan satu atau beberapa kolom untuk agregasi.","distractors":["Menghapus row.","Membuat table.","Mengubah nama database.","Menjalankan JavaScript."]},{"level":5,"question":"Apa yang dimaksud primary key?","correct":"Kolom atau gabungan kolom yang mengidentifikasi setiap baris secara unik.","distractors":["Kolom yang selalu berisi gambar.","Password database.","Nama database.","Index CSS."]},{"level":5,"question":"Kenapa query seperti SELECT * FROM users WHERE id = 1 perlu dipahami dengan teliti?","correct":"Karena query mengambil data sesuai kondisi yang ditentukan dan harus diarahkan ke tabel serta kolom yang benar.","distractors":["Karena SELECT hanya untuk CSS.","Karena WHERE mengubah warna.","Karena FROM membuat server.","Karena id selalu harus berupa gambar."]}]}};
  const TOTAL_QUESTIONS = 10;
  const LEVELS = [
    { label: "MUDAH", score: 10 },
    { label: "DASAR", score: 15 },
    { label: "MENENGAH", score: 20 },
    { label: "PRAKTIS", score: 30 },
    { label: "MENANTANG", score: 45 }
  ];

  const esc = (value) => String(value).replace(/[&<>\"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  }[char]));

  const iconSvg = (text, variant = "") => {
    const safe = esc(text).slice(0, 5);
    return `<svg viewBox="0 0 52 52" aria-hidden="true" class="quiz-svg ${variant}">
      <rect x="5.5" y="5.5" width="41" height="41" rx="13" fill="currentColor" opacity=".10"></rect>
      <rect x="6.5" y="6.5" width="39" height="39" rx="12" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".65"></rect>
      <text x="26" y="31" text-anchor="middle" fill="currentColor" font-size="10.5" font-family="Inter,Arial,sans-serif" font-weight="700" letter-spacing=".2">${safe}</text>
    </svg>`;
  };



  window.RPL5Arcade.register("programmingQuiz", (ctx) => {
    const { $, showStage, readBest, saveBest, bumpSession, getSession, setCleanup } = ctx;
    showStage("programmingQuiz");

    const selectScreen = $("#quizSelectScreen");
    const playScreen = $("#quizPlayScreen");
    const resultScreen = $("#quizResultScreen");
    const topicLine = $("#quizTopicLine");
    const questionCount = $("#quizQuestionCount");
    const scoreEl = $("#quizScore");
    const streakEl = $("#quizStreak");
    const languageChoices = $("#quizLanguageChoices");
    const changeTopic = $("#quizChangeTopic");
    const levelLabel = $("#quizLevelLabel");
    const difficultyLabel = $("#quizDifficultyLabel");
    const progressBar = $("#quizProgressBar");
    const progressText = $("#quizProgressText");
    const questionTopic = $("#quizQuestionTopic");
    const questionType = $("#quizQuestionType");
    const questionText = $("#quizQuestionText");
    const optionsEl = $("#quizOptions");
    const feedback = $("#quizFeedback");
    const feedbackIcon = $("#quizFeedbackIcon");
    const feedbackTitle = $("#quizFeedbackTitle");
    const feedbackText = $("#quizFeedbackText");
    const liveScore = $("#quizLiveScore");
    const nextButton = $("#quizNext");
    const resultTitle = $("#quizResultTitle");
    const resultSummary = $("#quizResultSummary");
    const resultScore = $("#quizResultScore");
    const resultCorrect = $("#quizResultCorrect");
    const resultAccuracy = $("#quizResultAccuracy");
    const resultBestStreak = $("#quizResultBestStreak");
    const chooseAgain = $("#quizChooseAgain");
    const replay = $("#quizReplay");
    const glassModeTrigger = $(".game-dashboard-header .game-brand-lockup");

    const toggleHiddenMarineGlass = () => {
      const dashboard = $("#gameDashboard");
      if (!dashboard) return;
      const enabled = !dashboard.classList.contains("glass-marine-mode");
      dashboard.classList.toggle("glass-marine-mode", enabled);
      dashboard.dataset.glassMarine = enabled ? "1" : "0";
      dashboard.setAttribute("data-theme", enabled ? "marine-glass" : "default");
    };

    // The hidden trigger must work from the dashboard home before the quiz stage opens.
    // Attach it immediately to the real header area and support both mouse and touch.
    if (glassModeTrigger && !glassModeTrigger.dataset.glassBound) {
      glassModeTrigger.dataset.glassBound = "1";
      glassModeTrigger.setAttribute("role", "button");
      glassModeTrigger.setAttribute("tabindex", "0");

      let lastPointerUp = 0;
      let doubleTapLock = false;

      const handleHiddenGlassTap = (event) => {
        if (event.type === "keydown" && event.key !== "Enter" && event.key !== " ") return;
        if (event.type === "keydown") event.preventDefault();

        const now = performance.now();
        const isSecondTap = now - lastPointerUp > 0 && now - lastPointerUp <= 480;
        lastPointerUp = now;

        if (!isSecondTap || doubleTapLock) return;
        doubleTapLock = true;
        toggleHiddenMarineGlass();
        window.setTimeout(() => { doubleTapLock = false; }, 220);
      };

      glassModeTrigger.addEventListener("pointerup", handleHiddenGlassTap, { passive: true });
      glassModeTrigger.addEventListener("keydown", handleHiddenGlassTap);
    }

    let topicKey = "";
    let questionIndex = 0;
    let currentQuestion = null;
    let score = 0;
    let correct = 0;
    let streak = 0;
    let bestStreak = 0;
    let answered = false;
    let session = 0;
    let usedByLevel = new Map();
    let answerPositionPool = [];
    let lastCorrectPosition = -1;

    const topicKeys = Object.keys(BANKS);
    const getLevelIndex = () => Math.min(4, Math.floor(questionIndex / 2));

    const shuffle = (arr) => {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    const nextCorrectPosition = () => {
      // A-D semuanya mungkin. Posisi diacak ulang pada setiap soal dan hanya
      // posisi yang sama persis berturut-turut yang dihindari.
      const available = [0, 1, 2, 3].filter(index => index !== lastCorrectPosition);
      const position = available[Math.floor(Math.random() * available.length)];
      lastCorrectPosition = position;
      return position;
    };

    const normalizeChoice = value => String(value ?? "").trim().replace(/\s+/g, " ").toLowerCase();

    const validateBank = () => {
      Object.entries(BANKS).forEach(([key, bank]) => {
        bank.questions.forEach((question, index) => {
          if (!question || typeof question.question !== "string" || typeof question.correct !== "string") {
            throw new Error(`Question data invalid: ${key} #${index + 1}`);
          }
          if (!Array.isArray(question.distractors) || question.distractors.length < 3) {
            throw new Error(`Question needs at least 3 distractors: ${key} #${index + 1}`);
          }
          const correct = normalizeChoice(question.correct);
          const distractors = question.distractors.map(normalizeChoice);
          if (distractors.includes(correct)) {
            throw new Error(`Correct answer also exists as distractor: ${key} #${index + 1}`);
          }
          if (new Set(distractors).size !== distractors.length) {
            throw new Error(`Duplicate distractor found: ${key} #${index + 1}`);
          }
        });
      });
    };

    const normalizeAnswerText = value => String(value ?? "")
      .normalize("NFKC")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();

    const pickRandomWrongChoices = question => {
      const correct = normalizeAnswerText(question.correct);
      const seen = new Set([correct]);
      const pool = shuffle(Array.isArray(question.distractors) ? question.distractors : []);
      const selected = [];

      for (const item of pool) {
        const key = normalizeAnswerText(item);
        if (!key || seen.has(key)) continue;
        seen.add(key);
        selected.push(item);
        if (selected.length === 3) break;
      }

      if (selected.length !== 3) {
        throw new Error("Soal harus memiliki tepat 3 pengecoh yang berbeda dari jawaban benar.");
      }
      return selected;
    };

    const assertAnswerSet = ordered => {
      const normalized = ordered.map(option => normalizeAnswerText(option.text));
      const correctCount = ordered.filter(option => option.isCorrect).length;
      const uniqueCount = new Set(normalized).size;
      if (ordered.length !== 4 || correctCount !== 1 || uniqueCount !== 4) {
        throw new Error("Invalid quiz answer set: harus 4 pilihan unik dengan tepat 1 jawaban benar.");
      }
    };

    const getQuestionExplanation = question => {
      if (question?.explanation) return question.explanation;
      return `Jawaban yang benar adalah “${question.correct}”. Pilihan lain adalah pengecoh; perhatikan kata kunci pada pertanyaan.`;
    };

    const makeChoiceIcon = (key) => {
      const bank = BANKS[key];
      if (key === "html") return iconSvg("<>", "svg-html");
      if (key === "css") return iconSvg("#", "svg-css");
      if (key === "javascript") return iconSvg("JS", "svg-js");
      if (key === "programmer") return iconSvg("<>/", "svg-prog");
      return iconSvg(bank.icon, `svg-${key}`);
    };

    const renderLanguageChoices = () => {
      languageChoices.innerHTML = "";
      const keys = topicKeys.filter(key => !["programmer","html","css","javascript"].includes(key));
      keys.forEach(key => {
        const bank = BANKS[key];
        const button = document.createElement("button");
        button.type = "button";
        button.className = "quiz-choice-card quiz-language-card";
        button.dataset.quizTopic = key;
        button.innerHTML = `<span class="quiz-choice-icon">${makeChoiceIcon(key)}</span><span><b>${esc(bank.name)}</b><small>${esc(bank.short)}</small></span>`;
        button.addEventListener("click", () => startQuiz(key));
        languageChoices.appendChild(button);
      });
    };

    const showSelect = () => {
      selectScreen.hidden = false;
      playScreen.hidden = true;
      resultScreen.hidden = true;
      topicLine.textContent = "PILIH TOPIK";
    };

    const syncQuizHud = () => {
      // Satu sumber data untuk seluruh HUD: soal aktif, skor, dan streak.
      // Nilai di header dan skor kecil di bawah selalu mengikuti state game yang sama.
      questionCount.textContent = `${Math.min(questionIndex + 1, TOTAL_QUESTIONS)}/${TOTAL_QUESTIONS}`;
      scoreEl.textContent = String(score);
      streakEl.textContent = String(streak);
      liveScore.textContent = String(score);
      progressText.textContent = `${Math.min(questionIndex + 1, TOTAL_QUESTIONS)} dari ${TOTAL_QUESTIONS}`;
      progressBar.style.transform = `scaleX(${Math.min(1, (questionIndex + 1) / TOTAL_QUESTIONS)})`;
    };

    const resetProgress = () => {
      questionIndex = 0;
      currentQuestion = null;
      score = 0;
      correct = 0;
      streak = 0;
      bestStreak = 0;
      answered = false;
      usedByLevel = new Map();
      answerPositionPool = [];
      lastCorrectPosition = -1;
      syncQuizHud();
    };

    const pickQuestion = () => {
      const bank = BANKS[topicKey];
      const level = getLevelIndex() + 1;
      const pool = bank.questions.filter(item => item.level === level);
      const used = usedByLevel.get(level) || new Set();
      let candidates = pool.filter((_, index) => !used.has(index));
      if (!candidates.length) {
        used.clear();
        candidates = pool;
      }
      const selected = candidates[Math.floor(Math.random() * candidates.length)];
      const originalIndex = pool.indexOf(selected);
      used.add(originalIndex);
      usedByLevel.set(level, used);
      return selected;
    };

    const renderQuestion = () => {
      const bank = BANKS[topicKey];
      currentQuestion = pickQuestion();
      answered = false;
      const level = LEVELS[getLevelIndex()];
      levelLabel.textContent = `TAHAP ${getLevelIndex() + 1}`;
      difficultyLabel.textContent = level.label;
      syncQuizHud();
      questionTopic.textContent = bank.name.toUpperCase();
      questionType.textContent = "PERTANYAAN DASAR";
      questionText.textContent = currentQuestion.question;
      feedback.hidden = true;
      nextButton.disabled = true;
      nextButton.textContent = questionIndex === TOTAL_QUESTIONS - 1 ? "LIHAT HASIL" : "LANJUT";
      // Hapus node lama secara eksplisit sebelum membuat empat pilihan baru.
      // Ini mencegah tombol pilihan tertinggal pada browser/runtime tertentu.
      optionsEl.replaceChildren();

      const wrongChoices = pickRandomWrongChoices(currentQuestion);
      const normalizedCorrect = normalizeChoice(currentQuestion.correct);
      const normalizedWrong = wrongChoices.map(normalizeChoice);

      // Hard guard: tepat satu jawaban benar dan tiga pengecoh berbeda.
      if (wrongChoices.length !== 3 || normalizedWrong.includes(normalizedCorrect) || new Set(normalizedWrong).size !== 3) {
        throw new Error("Quiz option generation produced an invalid answer set.");
      }
      const choices = [
        { text: currentQuestion.correct, isCorrect: true },
        ...wrongChoices.map(text => ({ text, isCorrect: false }))
      ];
      const correctSlot = nextCorrectPosition();
      const ordered = [];
      let wrongIndex = 0;
      for (let slot = 0; slot < 4; slot += 1) {
        if (slot === correctSlot) {
          ordered.push(choices[0]);
        } else {
          // choices[0] adalah jawaban benar, sehingga pengecoh dimulai dari index 1.
          ordered.push(choices[wrongIndex + 1]);
          wrongIndex += 1;
        }
      }

      assertAnswerSet(ordered);

      ordered.forEach((option, displayIndex) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "quiz-answer";
        button.dataset.isCorrect = option.isCorrect ? "1" : "0";
        button.innerHTML = `<span class="quiz-answer-letter">${String.fromCharCode(65 + displayIndex)}</span><span>${esc(option.text)}</span>`;
        button.addEventListener("click", () => { button.classList.add("is-selected"); answerQuestion(option.isCorrect); });
        optionsEl.appendChild(button);
      });
    };

    const answerQuestion = (isCorrect) => {
      if (answered || !currentQuestion) return;
      answered = true;
      const buttons = [...optionsEl.querySelectorAll(".quiz-answer")];
      buttons.forEach(button => {
        const buttonCorrect = button.dataset.isCorrect === "1";
        button.disabled = true;
        if (buttonCorrect) button.classList.add("is-correct");
        if (!buttonCorrect && !isCorrect && button.classList.contains("is-selected")) button.classList.add("is-wrong");
      });


      if (isCorrect) {
        correct += 1;
        streak += 1;
        bestStreak = Math.max(bestStreak, streak);
        score += LEVELS[getLevelIndex()].score + Math.max(0, streak - 1) * 2;
        feedbackTitle.textContent = "Jawaban benar";
        feedbackText.textContent = getQuestionExplanation(currentQuestion);
        feedbackIcon.textContent = "✓";
        feedback.classList.remove("is-wrong");
        feedback.classList.add("is-correct");
      } else {
        streak = 0;
        feedbackTitle.textContent = "Belum tepat";
        feedbackText.textContent = getQuestionExplanation(currentQuestion);
        feedbackIcon.textContent = "!";
        feedback.classList.remove("is-correct");
        feedback.classList.add("is-wrong");
      }

      syncQuizHud();
      feedback.hidden = false;
      nextButton.disabled = false;
    };

    const finishQuiz = () => {
      const bank = BANKS[topicKey];
      const accuracy = Math.round((correct / TOTAL_QUESTIONS) * 100);
      const bestKey = `rpl5-programming-quiz-best-${topicKey}`;
      const previousBest = readBest(bestKey);
      if (score > previousBest) saveBest(bestKey, score);
      selectScreen.hidden = true;
      playScreen.hidden = true;
      resultScreen.hidden = false;
      resultTitle.textContent = `${bank.name} selesai.`;
      resultSummary.textContent = `Kamu menjawab ${TOTAL_QUESTIONS} pertanyaan dari mudah sampai menantang.`;
      resultScore.textContent = String(score);
      resultCorrect.textContent = `${correct}/${TOTAL_QUESTIONS}`;
      resultAccuracy.textContent = `${accuracy}%`;
      resultBestStreak.textContent = String(bestStreak);
      topicLine.textContent = bank.name.toUpperCase();
    };

    const startQuiz = (key) => {
      if (!BANKS[key]) return;
      topicKey = key;
      session = bumpSession();
      resetProgress();
      const bank = BANKS[topicKey];
      topicLine.textContent = bank.name.toUpperCase();
      selectScreen.hidden = true;
      resultScreen.hidden = true;
      playScreen.hidden = false;
      renderQuestion();
    };

    const cleanup = () => {
      session += 1;
      answered = true;
    };
    setCleanup(cleanup);

    $("[data-quiz-topic=programmer]")?.addEventListener("click", () => startQuiz("programmer"));
    $("[data-quiz-topic=html]")?.addEventListener("click", () => startQuiz("html"));
    $("[data-quiz-topic=css]")?.addEventListener("click", () => startQuiz("css"));
    $("[data-quiz-topic=javascript]")?.addEventListener("click", () => startQuiz("javascript"));
    changeTopic.addEventListener("click", () => {
      cleanup();
      showSelect();
    });
    nextButton.addEventListener("click", () => {
      if (!answered) return;
      if (questionIndex >= TOTAL_QUESTIONS - 1) {
        finishQuiz();
        return;
      }
      questionIndex += 1;
      renderQuestion();
    });
    chooseAgain.addEventListener("click", () => {
      cleanup();
      showSelect();
    });
    replay.addEventListener("click", () => startQuiz(topicKey));

    validateBank();

    // Icons for the fixed web cards.
    const iconTargets = {
      programmer: $(".quiz-icon-programmer"), html: $(".quiz-icon-html"), css: $(".quiz-icon-css"), javascript: $(".quiz-icon-javascript")
    };
    Object.entries(iconTargets).forEach(([key, node]) => { if (node) node.innerHTML = makeChoiceIcon(key); });

    renderLanguageChoices();
    resetProgress();
    showSelect();
  });
})();
