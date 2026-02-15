import { useState } from 'react'

const TodoPage = () => {
  const [users, setUsers] = useState([])
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  })

  const addUser = (e) => {
    e.preventDefault()
    if (formData.name && formData.email) {
      const newUser = {
        ...formData,
        id: Date.now()
      }
      setUsers([...users, newUser])
      setFormData({ name: '', email: '', phone: '', company: '' })
    }
  }

  const deleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id))
  }

  return (
    <div className="container-fluid bg-light min-vh-100 py-5">
      <div className="container" style={{ maxWidth: '800px' }}>
        
        <div className="bg-primary text-white text-center p-4 rounded-3 shadow mb-4">
          <h2 className="fw-bold">Betül Korkmaz</h2>
          <p className="mb-0 opacity-75">React & Bootstrap ile Veri Yönetimi</p>
        </div>

        <div className="row g-3 mb-4 text-center">
          <div className="col-4">
            <div className="bg-white p-3 rounded shadow-sm border-top border-primary border-4">
              <h3 className="h5 text-muted">Toplam</h3>
              <p className="h2 fw-bold mb-0">{users.length}</p>
            </div>
          </div>
          <div className="col-4">
            <div className="bg-white p-3 rounded shadow-sm border-top border-info border-4">
              <h3 className="h5 text-muted">Aktif</h3>
              <p className="h2 fw-bold mb-0">{users.length}</p>
            </div>
          </div>
          <div className="col-4">
            <div className="bg-white p-3 rounded shadow-sm border-top border-success border-4">
              <h3 className="h5 text-muted">Yeni</h3>
              <p className="h2 fw-bold mb-0">0</p>
            </div>
          </div>
        </div>

        <div className="card shadow-sm border-0 mb-5">
          <div className="card-body p-4">
            <h5 className="card-title text-primary mb-4">Yeni Kullanıcı Ekle</h5>
            <form onSubmit={addUser}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label small fw-bold">Ad Soyad</label>
                  <input type="text" className="form-control" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Örn: Ahmet Yılmaz" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-bold">Email</label>
                  <input type="email" className="form-control" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="örn: ahmet@mail.com" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-bold">Telefon</label>
                  <input type="text" className="form-control" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="05XX XXX XX XX" />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-bold">Şirket</label>
                  <input type="text" className="form-control" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} placeholder="ABC Teknoloji" />
                </div>
                <div className="col-12 mt-4">
                  <button type="submit" className="btn btn-primary px-4 py-2 w-100 shadow-sm">Kullanıcı Ekle</button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <h5 className="mb-4 text-dark fw-bold">Kullanıcı Listesi</h5>
        <div className="list-group shadow-sm">
          {users.length === 0 && (
            <div className="list-group-item text-center py-4 text-muted">Henüz kullanıcı eklenmedi.</div>
          )}
          {users.map(user => (
            <div key={user.id} className="list-group-item list-group-item-action p-3 mb-2 rounded border shadow-sm bg-white d-flex justify-content-between align-items-center">
              <div>
                <h6 className="mb-1 text-primary fw-bold">{user.name}</h6>
                <div className="small text-muted">
                  <span className="me-3">📧 {user.email}</span>
                  <span className="me-3">📞 {user.phone || 'Yok'}</span>
                  <span>🏢 {user.company || 'Yok'}</span>
                </div>
              </div>
              <button onClick={() => deleteUser(user.id)} className="btn btn-danger btn-sm px-3 shadow-sm">Sil</button>
            </div>
          ))}
        </div>

        <div className="text-center mt-5 text-muted small">
          ---- Betül Korkmaz ----
        </div>
      </div>
    </div>
  )
}

export default TodoPage