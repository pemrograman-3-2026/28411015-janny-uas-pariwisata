'use client'

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/axios";
import { showToast } from "@/components/toats/toats";

export default function RegisterPage() {
  const router = useRouter();

  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [no_hp, setNoHp] = useState("");
  const [alamat, setAlamat] = useState("");

  const onRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await api.post("/user/register", {
        nama,
        email,
        password,
        no_hp,
        alamat,
      });

      showToast(res.data.message, "success");
      router.push("/");
    } catch (error: any) {
      showToast(
        error.response?.data?.message || "Register gagal",
        "danger"
      );
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div
        className="card border-0 shadow"
        style={{
          width: "100%",
          maxWidth: "400px",
          borderRadius: "12px",
        }}
      >
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <h4 className="fw-bold">Daftar Akun</h4>
            <p className="text-muted">
              Buat akun baru untuk melanjutkan
            </p>
          </div>

          <form onSubmit={onRegister}>
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Nama
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Masukkan Nama"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Email
              </label>
              <input
                type="email"
                className="form-control"
                placeholder="Masukkan Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                placeholder="Masukkan Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                No HP
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Masukkan No HP"
                value={no_hp}
                onChange={(e) => setNoHp(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">
                Alamat
              </label>
              <textarea
                className="form-control"
                placeholder="Masukkan Alamat"
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
                rows={2}
              />
            </div>

            <button
              type="submit"
              className="btn w-100 text-white"
              style={{
                backgroundColor: "#1e2a3a",
                borderRadius: "8px",
              }}
            >
              Daftar
            </button>
          </form>

          <p className="text-center mt-3 mb-0">
            Sudah punya akun?{" "}
            <Link href="/" className="text-decoration-none">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
