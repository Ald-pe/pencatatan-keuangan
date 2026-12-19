// ==========================================================
// Backend Catatan Keuangan - Google Apps Script
// Tempel file ini di: Spreadsheet > Extensions > Apps Script
// ==========================================================

// GANTI dengan token rahasia Anda sendiri, lalu isi token yang sama di menu Pengaturan web.
const TOKEN = 'ganti-dengan-token-rahasia-anda';
const SHEET_NAME = 'Transaksi';

// Kolom: A Tanggal | B Jenis | C Kategori | D Keterangan | E Jumlah
const HEADER = ['Tanggal', 'Jenis', 'Kategori', 'Keterangan', 'Jumlah'];

function doGet(e) {
  const p = e.parameter || {};

  if (p.token !== TOKEN) {
    return json({ ok: false, error: 'Token tidak valid' });
  }

  const sh = getSheet();

  switch (p.action) {
    case 'list': {
      const values = sh.getDataRange().getValues();
      const tz = Session.getScriptTimeZone();
      const data = [];
      for (let i = 1; i < values.length; i++) {   // i = 1 berarti baris 2 di sheet
        if (values[i][0] === '' || values[i][4] === '') continue;
        data.push({
          row: i + 1,                              // nomor baris asli di sheet
          tanggal: formatTanggal(values[i][0], tz),
          jenis: String(values[i][1]),
          kategori: String(values[i][2]),
          keterangan: String(values[i][3]),
          jumlah: Number(values[i][4])
        });
      }
      return json({ ok: true, data });
    }

    case 'add': {
    const jumlah = Number(p.jumlah);
    if (!p.tanggal || !p.jenis || !p.kategori || !jumlah || jumlah <= 0) {
      return json({ ok: false, error: 'Data tidak lengkap atau tidak valid' });
    }
    // Simpan tanggal sebagai teks yyyy-mm-dd agar konsisten
    sh.appendRow([p.tanggal, p.jenis, p.kategori, p.keterangan || '', jumlah]);
    return json({ ok: true });
  }

    case 'delete': {
    const row = Number(p.row);
    // Jangan pernah menghapus baris header
    if (!row || row < 2 || row > sh.getLastRow()) {
      return json({ ok: false, error: 'Nomor baris tidak valid' });
    }
    sh.deleteRow(row);
    return json({ ok: true });
  }

    default:
  return json({ ok: false, error: 'Aksi tidak dikenal' });
}
}

// Mengambil sheet "Transaksi"; membuat sheet dan header jika belum ada
function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADER);
    sh.getRange(1, 1, 1, HEADER.length).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function formatTanggal(value, tz) {
  // Jika sudah berbentuk yyyy-mm-dd, pakai langsung
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }
  // Cek tipe Date dengan cara yang tidak bergantung pada "instanceof"
  if (Object.prototype.toString.call(value) === '[object Date]') {
    return Utilities.formatDate(value, tz, 'yyyy-MM-dd');
  }
  // Jika berupa teks lain, coba ubah ke Date lalu format
  const d = new Date(value);
  return isNaN(d) ? String(value) : Utilities.formatDate(d, tz, 'yyyy-MM-dd');
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
