# Penjelasan Website Profil dan To-Do List

Dokumen ini menjelaskan cara kerja proyek dari struktur HTML, aturan CSS, sampai interaksi JavaScript.

## 1. Struktur proyek

```text
todo-list/
├── index.html
├── todo.html
├── style.css
├── script.js
└── makrab_3.JPG
```

- `index.html` adalah halaman portfolio utama, berisi profil, keahlian, galeri proyek, dan form kontak.
- `todo.html` adalah halaman daftar tugas.
- `style.css` mengatur tampilan responsif portfolio dan halaman daftar tugas.
- `script.js` mengatur interaksi daftar tugas, pesan saat daftar kosong, dan pemberitahuan bahwa form kontak belum terhubung ke layanan pengiriman.
- `makrab_3.JPG` adalah gambar yang ditampilkan pada bagian profil.

## 2. HTML: menyusun isi halaman

HTML memberikan struktur dan makna pada konten. Kedua halaman menggunakan kerangka dokumen yang sama:

```html
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Website Profil Pribadi</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- Konten halaman -->
    <script src="script.js"></script>
</body>
</html>
```

- `<!DOCTYPE html>` memberi tahu browser bahwa dokumen menggunakan HTML modern.
- `lang="id"` menyatakan bahasa utama halaman adalah Bahasa Indonesia.
- `meta charset="UTF-8"` mendukung karakter dan tanda baca umum.
- `meta viewport` membantu halaman menyesuaikan lebar layar ponsel.
- `<title>` menentukan judul tab browser.
- `<link rel="stylesheet">` menghubungkan HTML dengan file CSS.
- `<script src="script.js">` memuat JavaScript. Script diletakkan menjelang akhir `body` agar elemen halaman sudah tersedia saat JavaScript dijalankan.

### Elemen semantik

Halaman menggunakan elemen semantik agar bagian-bagiannya mudah dikenali:

- `<header>` berisi judul dan pengantar halaman.
- `<nav>` berisi tautan navigasi.
- `<main>` membungkus konten utama.
- `<section>` mengelompokkan konten dengan topik tertentu.
- `<footer>` menampilkan informasi penutup.

Di `index.html`, beberapa `section` mempunyai `id`, misalnya `id="profil"`, `id="keahlian"`, `id="proyek"`, dan `id="kontak"`. Nilai ini menjadi tujuan tautan navigasi seperti `<a href="#profil">Tentang</a>`. Tautan `href="todo.html"` membuka halaman daftar tugas.

### Navigasi menggunakan list

Menu navigasi menggunakan daftar tidak berurutan (`ul`). Setiap item menu berada di dalam `li`, dan teks menu dibuat menjadi tautan dengan `a`:

```html
<nav aria-label="Navigasi utama">
    <ul>
        <li><a href="#profil">Tentang</a></li>
        <li><a href="#keahlian">Keahlian</a></li>
        <li><a href="#proyek">Proyek</a></li>
        <li><a href="#kontak">Kontak</a></li>
    </ul>
</nav>
```

Navigasi juga menyediakan tautan ke halaman To-Do List.

### Konten profil dan keahlian

Hero portfolio menampilkan foto menggunakan `<img>`. Atribut `src` menentukan lokasi file gambar dan `alt` memberi keterangan teks:

```html
<img src="makrab_3.JPG" alt="Lanjib bersama teman-teman">
```

Bagian profil memuat nama, bidang studi, dan fokus belajar. Bagian keahlian menampilkan HTML/CSS, Python, dan Database. Galeri proyek memuat tiga kartu: Website Profil, To-Do List, dan Ruang Belajar. Kartu Ruang Belajar menggambarkan bidang yang sedang dieksplorasi, bukan proyek yang sudah selesai.

### Form kontak

Form pada `index.html` berisi input Nama, Email, Pesan, dan tombol kirim. Setiap `<label>` dihubungkan ke input dengan pasangan `for` dan `id`. Contohnya, `for="nama"` terhubung ke `id="nama"`. Hubungan ini membantu pengguna memilih kolom melalui label.

Form kontak belum mengirimkan data ke server atau email. Saat dikirim, `script.js` menampilkan pemberitahuan bahwa layanan pengiriman belum terhubung; data tidak dikirim.

### Halaman daftar tugas

`todo.html` memiliki form untuk memasukkan tugas baru. `id` pada form dan input serta class pada list memungkinkan JavaScript menemukan elemen-elemen tersebut:

```html
<form id="todo-form" class="todo-form">
    <label for="todo-input">Tugas baru</label>
    <input id="todo-input" type="text" placeholder="Contoh: belajar HTML..." required>
    <button type="submit">Tambah tugas</button>
</form>
```

Tugas baru dirender sebagai list berisi checkbox, teks, dan tombol hapus. Ketika belum ada tugas, JavaScript menampilkan pesan kondisi kosong. Tugas hanya tersimpan selama halaman terbuka; penyimpanan permanen belum diterapkan.

## 3. CSS: mengatur tampilan

CSS mengatur warna, jarak, ukuran, dan tata letak. Aturan CSS umumnya terdiri dari selector dan deklarasi:

```css
body {
  color: #1f2937;
  line-height: 1.6;
}
```

`body` adalah selector. `color` dan `line-height` adalah properti, sedangkan nilai di sebelah kanannya adalah pengaturan.

### Reset dan box model

Selector `*` menerapkan box model serta menghapus margin dan padding bawaan:

```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
```

Margin dan padding awal dihapus supaya jarak dapat diatur secara konsisten. `box-sizing: border-box` membuat padding dan border ikut dihitung dalam ukuran elemen.

### Tata letak halaman

- `body` mengatur warna latar, warna teks, tinggi minimum, dan jarak antarbaris.
- `.site-header` menampilkan navigasi yang tetap terlihat saat halaman digulir.
- `.hero`, `.skill-list`, dan `.project-grid` menggunakan CSS Grid untuk menyusun konten.
- `.page-shell` membatasi lebar konten dan menyesuaikan jarak di layar kecil.
- Variabel warna dan tipografi di `:root` menjaga tampilan konsisten di kedua halaman.
- Media query menata ulang kolom dan navigasi untuk layar tablet dan ponsel.

### Selector untuk list dan form

Aturan pada `.contact-form` dan `.todo-form` mengatur ukuran, border, padding, serta warna kontrol form. Selector `.todo-list`, `.todo-item`, `.todo-label`, dan `.delete-btn` mengatur tampilan daftar tugas, checkbox, serta tombol hapus.

Ketika sebuah tugas memiliki class `completed`, aturan berikut memberi efek selesai:

```css
.todo-item.completed .todo-text {
  text-decoration: line-through;
  color: #6b7280;
}
```

### Tampilan layar kecil

Media query pada lebar maksimal 800 piksel dan 600 piksel menata ulang hero, galeri, navigasi, dan form agar tetap nyaman digunakan di tablet maupun ponsel.

## 4. JavaScript: membuat daftar tugas interaktif

JavaScript mengambil elemen HTML menggunakan DOM (Document Object Model). Kode memilih setiap item tugas dan mengambil checkbox serta tombol hapusnya:

```js
document.querySelectorAll(".todo-list li").forEach(function (item) {
    const checkbox = item.querySelector('input[type="checkbox"]');
    const deleteButton = item.querySelector(".delete-btn");
});
```

`querySelectorAll(".todo-list li")` memilih tugas yang sudah ada di HTML. Fungsi `setupTodoItem` memasang interaksi pada checkbox dan tombol hapus. Pemeriksaan elemen form memastikan fitur tambah tugas hanya berjalan di halaman yang memiliki form tersebut.

Saat form dikirim, `preventDefault()` mencegah halaman dimuat ulang. JavaScript mengambil teks input dengan `trim()`, membuat elemen tugas baru menggunakan `createElement`, lalu memasukkannya ke dalam list. Teks diatur melalui `textContent` agar diperlakukan sebagai teks biasa. Setelah item ditambahkan, form dikosongkan dan fokus kembali ke input.

### Menandai tugas selesai

JavaScript memasang event `change` pada checkbox. Saat checkbox berubah, kode:

```js
item.classList.toggle("completed", checkbox.checked);
```

menambahkan class `completed` ketika checkbox dicentang dan menghapusnya ketika checkbox tidak dicentang. CSS kemudian menampilkan teks tercoret untuk tugas yang selesai.

### Menghapus tugas

Tombol dengan class `.delete-btn` mendapat event `click`. Saat tombol diklik, `li.remove()` menghapus item tugas tersebut dari halaman.

## 5. Alur saat halaman dibuka

1. Browser membaca struktur HTML.
2. File `style.css` dimuat untuk menata halaman.
3. Setelah elemen halaman tersedia, `script.js` dijalankan.
4. JavaScript memasang event pada daftar tugas dan memperbarui pesan kondisi kosong.
5. Pengguna dapat menambah tugas, mencentang tugas untuk menandai selesai, atau menghapus tugas. Pengiriman form kontak menampilkan keterangan bahwa layanan pengiriman belum dihubungkan.

## 6. Cara menjalankan

Buka `index.html` langsung di browser, lalu gunakan tautan **To-Do List** untuk membuka halaman tugas. Untuk menjalankan melalui server lokal, buka PowerShell di folder proyek dan jalankan:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Kemudian kunjungi `http://127.0.0.1:4173/index.html`.


MULAI

AMBIL elemen form dengan ID "todo-form"
AMBIL elemen input dengan ID "todo-input"
AMBIL elemen daftar tugas dengan class "todo-list"

FUNGSI setupTodoItem(item)

    AMBIL checkbox dari item
    AMBIL tombol hapus dari item

    JIKA checkbox dicentang
        TAMBAHKAN class "completed" pada item
    JIKA TIDAK
        HAPUS class "completed" dari item

    KETIKA checkbox berubah
        UBAH status class "completed"
        SESUAIKAN dengan kondisi checkbox

    KETIKA tombol hapus diklik
        HAPUS item dari daftar tugas

SELESAI FUNGSI


UNTUK SETIAP item yang ada di daftar tugas
    PANGGIL setupTodoItem(item)
SELESAI PERULANGAN


JIKA form, input, dan daftar tugas tersedia

    KETIKA form dikirim (submit)

        CEGAH halaman melakukan refresh

        AMBIL teks tugas dari input
        HAPUS spasi di awal dan akhir teks

        JIKA teks tugas kosong
            HENTIKAN proses
        AKHIR JIKA

        BUAT elemen daftar tugas baru (li)
        ATUR class menjadi "todo-item"

        BUAT elemen label
        ATUR class menjadi "todo-label"

        BUAT checkbox baru
        ATUR tipe menjadi checkbox

        BUAT elemen teks (span)
        ATUR class menjadi "todo-text"
        ISI dengan teks tugas

        MASUKKAN checkbox dan teks ke dalam label

        BUAT tombol hapus
        ATUR tipe tombol menjadi button
        ATUR class menjadi "delete-btn"
        ATUR teks tombol menjadi "Hapus"

        MASUKKAN label dan tombol hapus ke dalam item

        TAMBAHKAN item baru ke daftar tugas

        PANGGIL setupTodoItem(item)

        KOSONGKAN form
        FOKUSKAN kembali ke input

    SELESAI KETIKA

AKHIR JIKA

SELESAI