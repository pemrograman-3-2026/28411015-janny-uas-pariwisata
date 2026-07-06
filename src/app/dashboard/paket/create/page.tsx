'use client'

import { api } from "@/lib/axios"
import React, { useState } from "react"
import { useRouter } from "next/navigation"

export default function AdminCreatePaketPage() {
    const router = useRouter()
    
    // State data Paket Wisata
    const [namaPaket, setNamaPaket] = useState('')
    const [lokasi, setLokasi] = useState('')
    const [durasi, setDurasi] = useState('')
    const [kuota, setKuota] = useState(0)
    const [harga, setHarga] = useState(0)
    const [deskripsi, setDeskripsi] = useState('')

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const payload = {
                nama_paket: namaPaket,
                lokasi: lokasi,
                durasi: durasi,
                kuota: kuota,
                harga: harga,
                deskripsi: deskripsi
            }

            const res = await api.post('/paket', payload)
            
            
            alert(res.data.message || 'Paket berhasil ditambahkan')
            router.push('/dashboard/paket') 
        } catch (error: any) {
            console.log(error)
           
            const pesanGagal = error.response?.data?.message || 'Gagal menambahkan paket wisata'
            alert(pesanGagal)
        }
    }

    return (
        <div>
            <h4>Input Paket Wisata Baru</h4>
            <hr />
            <div className="row">
                <div className="col-md-6">
                    <form onSubmit={onSubmit}>
                        
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Nama Paket Wisata</label>
                            <input
                                type="text"
                                className="form-control"
                                required
                                value={namaPaket}
                                onChange={(e) => setNamaPaket(e.target.value)}
                                placeholder="Contoh: Paket Tour Labuan Bajo"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Lokasi Destinasi</label>
                            <input
                                type="text"
                                className="form-control"
                                required
                                value={lokasi}
                                onChange={(e) => setLokasi(e.target.value)}
                                placeholder="Contoh: Nusa Tenggara Timur"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Durasi Tour</label>
                            <input
                                type="text"
                                className="form-control"
                                required
                                value={durasi}
                                onChange={(e) => setDurasi(e.target.value)}
                                placeholder="Contoh: 3 Hari 2 Malam"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Kuota Peserta (Orang)</label>
                            <input
                                type="number"
                                className="form-control"
                                required
                                value={kuota}
                                onChange={(e) => setKuota(Number(e.target.value))}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Harga Paket (Rp)</label>
                            <input
                                type="number"
                                className="form-control"
                                required
                                value={harga}
                                onChange={(e) => setHarga(Number(e.target.value))}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Deskripsi / Fasilitas Paket</label>
                            <textarea 
                                className="form-control"
                                rows={4}
                                required
                                value={deskripsi}
                                onChange={(e) => setDeskripsi(e.target.value)}
                                placeholder="Tuliskan detail perjalanan dan fasilitas yang didapat..."
                            ></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary me-2">Simpan Paket</button>
                        <button type="button" className="btn btn-secondary" onClick={() => router.push('/dashboard/paket')}>Batal</button>
                    </form>
                </div>
            </div>
        </div>
    )
}