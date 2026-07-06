'use client'

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";

export interface IPaket {
  id_paket: number;
  nama_paket: string;
  deskripsi: string;
  harga: number;
  durasi: string;
  lokasi: string;
  kuota: number;
}

export default function AdminPaketPage() {
  const [pakets, setPakets] = useState<IPaket[]>([]);

  const getData = async () => {
    try {
      const res = await api.get('/paket');
      setPakets(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(angka);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>Data Paket Wisata</h4>
        <a href="/dashboard/paket/create" className="btn btn-primary">
          Tambah Paket
        </a>
      </div>

      <table className="table mt-4 table-hover">
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Paket</th>
            <th>Lokasi</th>
            <th>Durasi</th>
            <th>Kuota</th>
            <th>Harga</th>
            <th>Deskripsi</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {pakets.length === 0 ? (
            <tr>
              <td colSpan={8} className="text-center text-muted">
                Belum ada data paket wisata
              </td>
            </tr>
          ) : (
            pakets.map((paket, index) => {
              return (
                <tr key={paket.id_paket}>
                  <td>{index + 1}</td>
                  <td>{paket.nama_paket}</td>
                  <td>{paket.lokasi}</td>
                  <td>{paket.durasi}</td>
                  <td>{paket.kuota} orang</td>
                  <td>{formatRupiah(Number(paket.harga))}</td>
                  <td>{paket.deskripsi}</td>
                  <td>
                    <span className="text-muted">Aksi</span>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}