import { Link } from 'react-router'
import Card from '../components/Card'

function Home() {
  return (
    <main>
      <h1>Share.Bill</h1>
      <p>
        Aplikasi pembagian tagihan yang adil dan transparan berdasarkan pesanan
        masing-masing orang.
      </p>

      <Card
        title="Mulai Sesi Tagihan Baru"
        subtitle="Catat pesanan bersama teman dan ketahui pembagian biaya secara instan."
      >
        <p>
          Siapkan sesi tagihan untuk makan bersama atau belanja kelompok tanpa
          repot menghitung manual satu per satu.
        </p>

        <div style={{ marginTop: '20px' }}>
          <Link to="/create-bill" className="btn btn-primary btn-md">
            Buat Tagihan Sekarang
          </Link>
        </div>
      </Card>

      <Card
        title="Cara Kerja Share.Bill"
        subtitle="Tiga langkah sederhana pembagian tagihan pesanan"
      >
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number" aria-hidden="true">
              1
            </div>
            <h3 className="step-title">1. Buat Sesi Tagihan</h3>
            <p className="step-desc">
              Beri nama sesi pengeluaran agar mudah dikenali oleh seluruh
              anggota.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number" aria-hidden="true">
              2
            </div>
            <h3 className="step-title">2. Catat Anggota & Menu</h3>
            <p className="step-desc">
              Daftarkan teman yang ikut serta dan masukkan daftar menu yang
              dipesan.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number" aria-hidden="true">
              3
            </div>
            <h3 className="step-title">3. Hitung Transparan</h3>
            <p className="step-desc">
              Dapatkan rincian total yang harus dibayarkan setiap orang tanpa
              salah hitung.
            </p>
          </div>
        </div>
      </Card>
    </main>
  )
}

export default Home
