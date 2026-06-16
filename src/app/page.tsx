
'use client'

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/axios";
import { showToast } from "@/components/toats/toats";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await api.post("/user/login", {
        email,
        password,
      });

      // Simpan data user ke localStorage
      localStorage.setItem("user", JSON.stringify(res.data.data));

      showToast(res.data.message, "success");

      // Redirect ke halaman admin
      router.push("/admin");
    } catch (error: any) {
      showToast(
        error.response?.data?.message || "Login gagal",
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
            <h4 className="fw-bold">Selamat Datang</h4>
            <p className="text-muted">
              Silahkan login ke akun Anda
            </p>
          </div>

          <form onSubmit={onLogin}>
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

            <div className="mb-4">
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

            <button
              type="submit"
              className="btn w-100 text-white"
              style={{
                backgroundColor: "#1e2a3a",
                borderRadius: "8px",
              }}
            >
              Masuk
            </button>
          </form>

          <p className="text-center mt-3 mb-2">
            Belum punya akun?
          </p>

          <Link href="/register">
            <button
              type="button"
              className="btn w-100 btn-outline-dark"
            >
              Daftar
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

