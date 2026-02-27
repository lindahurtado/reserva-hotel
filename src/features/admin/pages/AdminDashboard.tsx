import "../../../styles/admin/adminDashboard.css"

const AdminDashboard = () => {
    return (
        <div className="admin-dashboard">
            <h1 className="admin-dashboard-title">Panel de Administración</h1>
            <nav className="admin-dashboard-nav">
                <a href="/admin/hotels" className="admin-dashboard-option">Gestión de Hoteles</a>
                <a href="/admin/rooms" className="admin-dashboard-option">Gestión de Habitaciones</a>
                <a href="/admin/bookings" className="admin-dashboard-option">Gestión de Reservas</a>
            </nav>
        </div>
    )
}

export default AdminDashboard;