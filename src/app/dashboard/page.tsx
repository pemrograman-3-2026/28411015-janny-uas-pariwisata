export default function DashboardPage() {
  return (
    <>
      <h2 className="fw-bold mb-4">
        Dashboard Admin Pariwisata
      </h2>

      <div className="row">
        <div className="col-md-3 mb-3">
          <div className="card border-0 shadow">
            <div className="card-body">
              <h6>Total User</h6>
              <h2>0</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card border-0 shadow">
            <div className="card-body">
              <h6>Total Paket Wisata</h6>
              <h2>0</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card border-0 shadow">
            <div className="card-body">
              <h6>Total Transaksi</h6>
              <h2>0</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card border-0 shadow">
            <div className="card-body">
              <h6>Total Pendapatan</h6>
              <h2>Rp 0</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow mt-4">
        <div className="card-header bg-white fw-bold">
          Selamat Datang
        </div>

        <div className="card-body">
          <p>
            Selamat datang di Dashboard Admin Pariwisata.
          </p>

          <ul>
            <li>Kelola Data Paket Wisata</li>
            <li>Kelola Data User</li>
            <li>Kelola Data Transaksi</li>
            <li>Lihat Statistik Sistem</li>
          </ul>
        </div>
      </div>
    </>
  );
}