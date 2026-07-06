'use client'

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import { showToast } from "@/components/toats/toats";

interface User {
  id_user: number;
  nama: string;
}

interface Paket {
  id_paket: number;
  nama_paket: string;
  harga: number;
}

interface DetailTransaksi {
  id_detail: number;
  jumlah: number;
  subtotal: number;
  paket_wisata: Paket;
}

interface Transaksi {
  id_transaksi: number;
  id_user: number;
  tanggal_transaksi: string;
  total_harga: number;
  status: string;
  user: User;
  detail_transaksi: DetailTransaksi[];
}

export default function TransaksiPage() {
  const [transaksis, setTransaksis] = useState<Transaksi[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [pakets, setPakets] = useState<Paket[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    id_user: "",
    id_paket: "",
    jumlah: "1",
    tanggal_transaksi: new Date().toISOString().split('T')[0],
    status: "pending",
  });

  const fetchTransaksis = async () => {
    const res = await api.get("/transaksi");
    setTransaksis(res.data);
  };

  const fetchData = async () => {
    const [userRes, paketRes] = await Promise.all([
      api.get("/user"),
      api.get("/paket"),
    ]);
    setUsers(userRes.data);
    setPakets(paketRes.data);
  };

  useEffect(() => {
    fetchTransaksis();
    fetchData();
  }, []);

  const resetForm = () => {
    setForm({
      id_user: "",
      id_paket: "",
      jumlah: "1",
      tanggal_transaksi: new Date().toISOString().split('T')[0],
      status: "pending",
    });
    setShowForm(false);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const selectedPaket = pakets.find(
      (p) => p.id_paket === Number(form.id_paket)
    );

    if (!selectedPaket) {
      showToast("Paket tidak ditemukan", "danger");
      return;
    }

    const jumlah = Number(form.jumlah);
    const subtotal = Number(selectedPaket.harga) * jumlah;

    const payload = {
      id_user: Number(form.id_user),
      tanggal_transaksi: form.tanggal_transaksi,
      status: form.status,
      details: [
        {
          id_paket: Number(form.id_paket),
          jumlah,
          subtotal,
        },
      ],
    };

    try {
      await api.post("/transaksi", payload);
      showToast("Transaksi berhasil ditambahkan", "success");
      resetForm();
      fetchTransaksis();
    } catch (error: any) {
      showToast(
        error.response?.data?.message || "Gagal menyimpan transaksi",
        "danger"
      );
    }
  };

  const onUpdateStatus = async (id: number, status: string) => {
    try {
      await api.put(`/transaksi/${id}`, { status });
      showToast("Status berhasil diupdate", "success");
      fetchTransaksis();
    } catch (error: any) {
      showToast(
        error.response?.data?.message || "Gagal update status",
        "danger"
      );
    }
  };

  const onDelete = async (id: number) => {
    if (!confirm("Yakin ingin hapus transaksi ini?")) return;

    try {
      await api.delete(`/transaksi/${id}`);
      showToast("Transaksi berhasil dihapus", "success");
      fetchTransaksis();
    } catch (error: any) {
      showToast(
        error.response?.data?.message || "Gagal hapus transaksi",
        "danger"
      );
    }
  };

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(angka);
  };

  const formatTanggal = (tanggal: string) => {
    if (!tanggal) return "-";
    return new Date(tanggal).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'dibayar':
        return 'bg-success';
      case 'selesai':
        return 'bg-primary';
      default:
        return 'bg-warning text-dark';
    }
  };

  const selectedPaket = pakets.find(
    (p) => p.id_paket === Number(form.id_paket)
  );
  const previewTotal = selectedPaket
    ? Number(selectedPaket.harga) * Number(form.jumlah)
    : 0;

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Data Transaksi</h2>
        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Tambah Transaksi
        </button>
      </div>

      {showForm && (
        <div className="card border-0 shadow mb-4">
          <div className="card-header bg-white fw-bold">
            Tambah Transaksi
          </div>
          <div className="card-body">
            <form onSubmit={onSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">User</label>
                  <select
                    className="form-select"
                    value={form.id_user}
                    onChange={(e) => setForm({ ...form, id_user: e.target.value })}
                    required
                  >
                    <option value="">Pilih User</option>
                    {users.map((user) => (
                      <option key={user.id_user} value={user.id_user}>
                        {user.nama}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Paket Wisata</label>
                  <select
                    className="form-select"
                    value={form.id_paket}
                    onChange={(e) => setForm({ ...form, id_paket: e.target.value })}
                    required
                  >
                    <option value="">Pilih Paket</option>
                    {pakets.map((paket) => (
                      <option key={paket.id_paket} value={paket.id_paket}>
                        {paket.nama_paket} - {formatRupiah(Number(paket.harga))}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label fw-semibold">Jumlah</label>
                  <input
                    type="number"
                    className="form-control"
                    min="1"
                    value={form.jumlah}
                    onChange={(e) => setForm({ ...form, jumlah: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label fw-semibold">Tanggal</label>
                  <input
                    type="date"
                    className="form-control"
                    value={form.tanggal_transaksi}
                    onChange={(e) => setForm({ ...form, tanggal_transaksi: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label fw-semibold">Status</label>
                  <select
                    className="form-select"
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    <option value="pending">Pending</option>
                    <option value="dibayar">Dibayar</option>
                    <option value="selesai">Selesai</option>
                  </select>
                </div>
                <div className="col-md-12 mb-3">
                  <div className="alert alert-info mb-0">
                    Total: <strong>{formatRupiah(previewTotal)}</strong>
                  </div>
                </div>
              </div>
              <button type="submit" className="btn btn-primary me-2">
                Simpan
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Batal
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="card border-0 shadow">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>No</th>
                  <th>User</th>
                  <th>Paket</th>
                  <th>Tanggal</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {transaksis.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center text-muted">
                      Belum ada data transaksi
                    </td>
                  </tr>
                ) : (
                  transaksis.map((transaksi, index) => (
                    <tr key={transaksi.id_transaksi}>
                      <td>{index + 1}</td>
                      <td>{transaksi.user?.nama || "-"}</td>
                      <td>
                        {transaksi.detail_transaksi?.map((d) => (
                          <div key={d.id_detail}>
                            {d.paket_wisata?.nama_paket} (x{d.jumlah})
                          </div>
                        ))}
                      </td>
                      <td>{formatTanggal(transaksi.tanggal_transaksi)}</td>
                      <td>{formatRupiah(Number(transaksi.total_harga))}</td>
                      <td>
                        <select
                          className={`form-select form-select-sm ${getStatusBadge(transaksi.status)}`}
                          value={transaksi.status}
                          onChange={(e) =>
                            onUpdateStatus(transaksi.id_transaksi, e.target.value)
                          }
                          style={{ width: '120px' }}
                        >
                          <option value="pending">Pending</option>
                          <option value="dibayar">Dibayar</option>
                          <option value="selesai">Selesai</option>
                        </select>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => onDelete(transaksi.id_transaksi)}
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
      </div>
    </>
  );
}
