import { useState } from "react";
import axios from "axios";
import useSWR from "swr";

const API = "http://localhost:5000/api/siswa";

const fetcher = (url) => axios.get(url).then((res) => res.data);

const formKosong = { kode: "", nama: "", alamat: "", tgl: "", jurusan: "" };

const inputClass =
  "w-full border border-purple-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 disabled:bg-gray-100";

const DaftarSiswa = () => {
  const { data, error, mutate } = useSWR(API, fetcher);
  const [form, setForm] = useState(formKosong);
  const [modeEdit, setModeEdit] = useState(false);
  const [kodeAwal, setKodeAwal] = useState("");
  const [pesan, setPesan] = useState("");

  const ubahInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const batal = () => {
    setForm(formKosong);
    setModeEdit(false);
    setKodeAwal("");
  };

  // TAMBAH atau SIMPAN PERUBAHAN
  const simpan = async (e) => {
    e.preventDefault();
    try {
      if (modeEdit) {
        await axios.put(`${API}/${encodeURIComponent(kodeAwal)}`, form);
        setPesan("Data berhasil diubah");
      } else {
        await axios.post(API, form);
        setPesan("Data berhasil ditambahkan");
      }
      batal();
      mutate();
    } catch (err) {
      setPesan(err.response?.data?.error || "Terjadi kesalahan");
    }
  };

  // EDIT: isi form dengan data siswa yang dipilih
  const edit = (s) => {
    setForm({
      kode: s.kode,
      nama: s.nama,
      alamat: s.alamat,
      tgl: s.tgl && !s.tgl.startsWith("0000") ? s.tgl : "",
      jurusan: s.jurusan,
    });
    setKodeAwal(s.kode);
    setModeEdit(true);
    setPesan("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // HAPUS
  const hapus = async (kode) => {
    if (!window.confirm(`Hapus siswa dengan kode ${kode}?`)) return;
    try {
      await axios.delete(`${API}/${kode}`);
      setPesan("Data berhasil dihapus");
      mutate();
    } catch (err) {
      setPesan(err.response?.data?.error || "Gagal menghapus data");
    }
  };

  if (error) {
    return (
      <p className="text-center text-red-600">
        Gagal memuat data. Pastikan backend sudah berjalan.
      </p>
    );
  }

  if (!data) {
    return <p className="text-center text-purple-700">Memuat data...</p>;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-purple-700 mb-6">Data Siswa</h1>

      {pesan && (
        <div className="bg-purple-100 border border-purple-300 text-purple-800 px-4 py-2 rounded mb-4">
          {pesan}
        </div>
      )}

      {/* FORM */}
      <form onSubmit={simpan} className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-lg font-semibold text-purple-700 mb-4">
          {modeEdit ? "Edit Siswa" : "Tambah Siswa"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Kode Siswa</label>
            <input
              name="kode"
              value={form.kode}
              onChange={ubahInput}
              required
              className={inputClass}
              placeholder="Contoh: S001"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Nama Siswa</label>
            <input
              name="nama"
              value={form.nama}
              onChange={ubahInput}
              required
              className={inputClass}
              placeholder="Nama lengkap"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Tanggal Lahir</label>
            <input
              type="date"
              name="tgl"
              value={form.tgl}
              onChange={ubahInput}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Jurusan</label>
            <input
              name="jurusan"
              value={form.jurusan}
              onChange={ubahInput}
              required
              className={inputClass}
              placeholder="Contoh: Teknik Informatika"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm mb-1">Alamat</label>
            <input
              name="alamat"
              value={form.alamat}
              onChange={ubahInput}
              required
              className={inputClass}
              placeholder="Alamat lengkap"
            />
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
          >
            {modeEdit ? "Simpan Perubahan" : "Tambah"}
          </button>
          {modeEdit && (
            <button
              type="button"
              onClick={batal}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
            >
              Batal
            </button>
          )}
        </div>
      </form>

      {/* TABEL */}
      <div className="bg-white p-6 rounded-lg shadow overflow-x-auto">
        <p className="text-sm text-gray-500 mb-3">Total: {data.length} siswa</p>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-purple-600 text-white text-left">
              <th className="border p-2">Kode</th>
              <th className="border p-2">Nama</th>
              <th className="border p-2">Alamat</th>
              <th className="border p-2">Tanggal Lahir</th>
              <th className="border p-2">Jurusan</th>
              <th className="border p-2 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan="6" className="border p-4 text-center text-gray-500">
                  Tidak ada data
                </td>
              </tr>
            ) : (
              data.map((s) => (
                <tr key={s.kode} className="hover:bg-purple-50">
                  <td className="border p-2">{s.kode}</td>
                  <td className="border p-2">{s.nama}</td>
                  <td className="border p-2">{s.alamat}</td>
                  <td className="border p-2">{s.tgl}</td>
                  <td className="border p-2">{s.jurusan}</td>
                  <td className="border p-2 text-center whitespace-nowrap">
                    <button
                      onClick={() => edit(s)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => hapus(s.kode)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DaftarSiswa;