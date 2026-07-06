'use client'

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import { showToast } from "@/components/toats/toats";

interface User {
  id_user: number;
  nama: string;
  email: string;
  no_hp: string;
  alamat: string;
  role: string;
}

export default function UserPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState({
    nama: "",
    email: "",
    no_hp: "",
    alamat: "",
    role: "customer",
    password: "",
  });

  const fetchUsers = async () => {
    const res = await api.get("/user");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const resetForm = () => {
    setForm({
      nama: "",
      email: "",
      no_hp: "",
      alamat: "",
      role: "customer",
      password: "",
    });
    setEditId(null);
    setShowForm(false);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload: any = {
      nama: form.nama,
      email: form.email,
      no_hp: form.no_hp,
      alamat: form.alamat,
      role: form.role,
    };

    if (form.password) {
      payload.password = form.password;
    }

    try {
      if (editId) {
        await api.put(`/user/${editId}`, payload);
        showToast("User berhasil diupdate", "success");
      } else {
        await api.post("/user/register", {
          ...payload,
          password: form.password,
        });
        showToast("User berhasil ditambahkan", "success");
      }

      resetForm();
      fetchUsers();
    } catch (error: any) {
      showToast(
        error.response?.data?.message || "Gagal menyimpan user",
        "danger"
      );
    }
  };

  const onEdit = (user: User) => {
    setForm({
      nama: user.nama || "",
      email: user.email || "",
      no_hp: user.no_hp || "",
      alamat: user.alamat || "",
      role: user.role || "customer",
      password: "",
    });
    setEditId(user.id_user);
    setShowForm(true);
  };

  const onDelete = async (id: number) => {
    if (!confirm("Yakin ingin hapus user ini?")) return;

    try {
      await api.delete(`/user/${id}`);
      showToast("User berhasil dihapus", "success");
      fetchUsers();
    } catch (error: any) {
      showToast(
        error.response?.data?.message || "Gagal hapus user",
        "danger"
      );
    }
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Data User</h2>
        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Tambah User
        </button>
      </div>

      {showForm && (
        <div className="card border-0 shadow mb-4">
          <div className="card-header bg-white fw-bold">
            {editId ? "Edit User" : "Tambah User"}
          </div>
          <div className="card-body">
            <form onSubmit={onSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Nama</label>
                  <input
                    type="text"
                    className="form-control"
                    value={form.nama}
                    onChange={(e) => setForm({ ...form, nama: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">
                    Password {editId && "(kosongkan jika tidak diubah)"}
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required={!editId}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">No HP</label>
                  <input
                    type="text"
                    className="form-control"
                    value={form.no_hp}
                    onChange={(e) => setForm({ ...form, no_hp: e.target.value })}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Role</label>
                  <select
                    className="form-select"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                  >
                    <option value="customer">Customer</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div className="col-md-12 mb-3">
                  <label className="form-label fw-semibold">Alamat</label>
                  <textarea
                    className="form-control"
                    rows={2}
                    value={form.alamat}
                    onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                  />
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
                  <th>Nama</th>
                  <th>Email</th>
                  <th>No HP</th>
                  <th>Role</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center text-muted">
                      Belum ada data user
                    </td>
                  </tr>
                ) : (
                  users.map((user, index) => (
                    <tr key={user.id_user}>
                      <td>{index + 1}</td>
                      <td>{user.nama}</td>
                      <td>{user.email}</td>
                      <td>{user.no_hp}</td>
                      <td>
                        <span className={`badge ${user.role === 'admin' ? 'bg-primary' : 'bg-secondary'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-warning me-1"
                          onClick={() => onEdit(user)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => onDelete(user.id_user)}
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
