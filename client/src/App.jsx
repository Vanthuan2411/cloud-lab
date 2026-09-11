import { useEffect, useState } from "react";

function App() {
    const [students, setStudents] = useState([]);

    const [form, setForm] = useState({
        studentId: "",
        name: "",
        email: ""
    });

    const [editingId, setEditingId] = useState(null);

    const loadStudents = async () => {
        try {
            const response = await fetch("/api/students");

            if (!response.ok) {
                throw new Error("Không thể lấy danh sách sinh viên");
            }

            const data = await response.json();
            setStudents(data);
        } catch (error) {
            console.error("Lỗi:", error);
            alert(error.message);
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    const handleChange = (event) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const url = editingId
                ? `/api/students/${editingId}`
                : "/api/students";

            const method = editingId ? "PUT" : "POST";

            const response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            });

            if (!response.ok) {
                throw new Error(
                    editingId
                        ? "Không thể cập nhật sinh viên"
                        : "Không thể thêm sinh viên"
                );
            }

            setForm({
                studentId: "",
                name: "",
                email: ""
            });

            setEditingId(null);
            await loadStudents();

            alert(
                editingId
                    ? "Cập nhật sinh viên thành công!"
                    : "Thêm sinh viên thành công!"
            );
        } catch (error) {
            console.error("Lỗi:", error);
            alert(error.message);
        }
    };

    const handleEdit = (student) => {
        setEditingId(student._id);

        setForm({
            studentId: student.studentId || "",
            name: student.name || "",
            email: student.email || ""
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const handleCancelEdit = () => {
        setEditingId(null);

        setForm({
            studentId: "",
            name: "",
            email: ""
        });
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Bạn có chắc muốn xóa sinh viên này không?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const response = await fetch(`/api/students/${id}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                throw new Error("Không thể xóa sinh viên");
            }

            await loadStudents();

            alert("Xóa sinh viên thành công!");
        } catch (error) {
            console.error("Lỗi:", error);
            alert(error.message);
        }
    };

    return (
        <>
            <style>{`
                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    font-family: Arial, Helvetica, sans-serif;
                    background: #f4f7fb;
                    color: #1f2937;
                }

                .app {
                    min-height: 100vh;
                }

                .header {
                    background: linear-gradient(135deg, #2563eb, #7c3aed);
                    color: white;
                    padding: 35px 20px;
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
                }

                .header-content {
                    max-width: 1200px;
                    margin: auto;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 20px;
                }

                .logo {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                }

                .logo-icon {
                    width: 60px;
                    height: 60px;
                    border-radius: 15px;
                    background: rgba(255, 255, 255, 0.2);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 32px;
                }

                .header h1 {
                    margin: 0;
                    font-size: 30px;
                }

                .header p {
                    margin: 7px 0 0;
                    opacity: 0.9;
                }

                .version {
                    background: white;
                    color: #4f46e5;
                    padding: 10px 18px;
                    border-radius: 20px;
                    font-weight: bold;
                    white-space: nowrap;
                }

                .container {
                    max-width: 1200px;
                    margin: 30px auto;
                    padding: 0 20px;
                }

                .stats {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 20px;
                    margin-bottom: 25px;
                }

                .stat-card {
                    background: white;
                    padding: 22px;
                    border-radius: 15px;
                    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
                }

                .stat-title {
                    color: #6b7280;
                    font-size: 14px;
                    margin-bottom: 8px;
                }

                .stat-value {
                    font-size: 28px;
                    font-weight: bold;
                    color: #2563eb;
                }

                .card {
                    background: white;
                    border-radius: 15px;
                    padding: 25px;
                    margin-bottom: 25px;
                    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
                }

                .card-title {
                    margin-top: 0;
                    margin-bottom: 20px;
                    font-size: 21px;
                    color: #111827;
                }

                .form-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 18px;
                }

                .form-group {
                    display: flex;
                    flex-direction: column;
                }

                .form-group label {
                    font-weight: bold;
                    margin-bottom: 7px;
                    font-size: 14px;
                }

                .form-group input {
                    padding: 12px 14px;
                    border: 1px solid #d1d5db;
                    border-radius: 8px;
                    font-size: 15px;
                    outline: none;
                    transition: 0.2s;
                }

                .form-group input:focus {
                    border-color: #2563eb;
                    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
                }

                .buttons {
                    display: flex;
                    gap: 10px;
                    margin-top: 20px;
                }

                button {
                    border: none;
                    border-radius: 8px;
                    padding: 11px 18px;
                    cursor: pointer;
                    font-size: 14px;
                    font-weight: bold;
                    transition: 0.2s;
                }

                button:hover {
                    transform: translateY(-1px);
                    opacity: 0.9;
                }

                .btn-primary {
                    background: #2563eb;
                    color: white;
                }

                .btn-secondary {
                    background: #6b7280;
                    color: white;
                }

                .btn-edit {
                    background: #f59e0b;
                    color: white;
                    margin-right: 7px;
                }

                .btn-delete {
                    background: #dc2626;
                    color: white;
                }

                .table-wrapper {
                    overflow-x: auto;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th {
                    background: #f3f4f6;
                    color: #374151;
                    text-align: left;
                    padding: 14px;
                    font-size: 14px;
                }

                td {
                    padding: 14px;
                    border-bottom: 1px solid #e5e7eb;
                    font-size: 14px;
                }

                tr:hover td {
                    background: #f9fafb;
                }

                .empty {
                    text-align: center;
                    padding: 30px;
                    color: #6b7280;
                }

                .footer {
                    text-align: center;
                    padding: 25px;
                    color: #6b7280;
                    font-size: 14px;
                }

                @media (max-width: 768px) {
                    .header-content {
                        flex-direction: column;
                        align-items: flex-start;
                    }

                    .stats {
                        grid-template-columns: 1fr;
                    }

                    .form-grid {
                        grid-template-columns: 1fr;
                    }

                    .header h1 {
                        font-size: 24px;
                    }

                    .buttons {
                        flex-wrap: wrap;
                    }
                }
            `}</style>

            <div className="app">

                <header className="header">
                    <div className="header-content">

                        <div className="logo">
                            <div className="logo-icon">
                                🎓
                            </div>

                            <div>
                                <h1>
                                    Quản lý sinh viên
                                </h1>

                                <p>
                                    Student Management System
                                </p>
                            </div>
                        </div>

                        <div className="version">
                            FRONTEND v2.0
                        </div>

                    </div>
                </header>

                <main className="container">

                    <div className="stats">

                        <div className="stat-card">
                            <div className="stat-title">
                                Tổng số sinh viên
                            </div>

                            <div className="stat-value">
                                {students.length}
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-title">
                                Database
                            </div>

                            <div className="stat-value">
                                MongoDB
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-title">
                                Technology
                            </div>

                            <div className="stat-value">
                                MERN
                            </div>
                        </div>

                    </div>

                    <div className="card">

                        <h2 className="card-title">
                            {editingId
                                ? "✏️ Chỉnh sửa sinh viên"
                                : "➕ Thêm sinh viên"}
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <div className="form-grid">

                                <div className="form-group">
                                    <label>
                                        Mã sinh viên
                                    </label>

                                    <input
                                        type="text"
                                        name="studentId"
                                        value={form.studentId}
                                        onChange={handleChange}
                                        placeholder="VD: SV001"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>
                                        Họ và tên
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="Nhập họ tên"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="example@gmail.com"
                                        required
                                    />
                                </div>

                            </div>

                            <div className="buttons">

                                <button
                                    type="submit"
                                    className="btn-primary"
                                >
                                    {editingId
                                        ? "💾 Cập nhật"
                                        : "➕ Thêm sinh viên"}
                                </button>

                                {editingId && (
                                    <button
                                        type="button"
                                        className="btn-secondary"
                                        onClick={handleCancelEdit}
                                    >
                                        Hủy
                                    </button>
                                )}

                            </div>

                        </form>

                    </div>

                    <div className="card">

                        <h2 className="card-title">
                            📋 Danh sách sinh viên
                        </h2>

                        <div className="table-wrapper">

                            <table>

                                <thead>
                                    <tr>
                                        <th>
                                            STT
                                        </th>

                                        <th>
                                            Mã sinh viên
                                        </th>

                                        <th>
                                            Họ và tên
                                        </th>

                                        <th>
                                            Email
                                        </th>

                                        <th>
                                            Thao tác
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {students.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan="5"
                                                className="empty"
                                            >
                                                Chưa có sinh viên nào
                                            </td>
                                        </tr>
                                    ) : (
                                        students.map((student, index) => (
                                            <tr key={student._id}>

                                                <td>
                                                    {index + 1}
                                                </td>

                                                <td>
                                                    <strong>
                                                        {student.studentId}
                                                    </strong>
                                                </td>

                                                <td>
                                                    {student.name}
                                                </td>

                                                <td>
                                                    {student.email}
                                                </td>

                                                <td>

                                                    <button
                                                        className="btn-edit"
                                                        onClick={() =>
                                                            handleEdit(student)
                                                        }
                                                    >
                                                        ✏️ Sửa
                                                    </button>

                                                    <button
                                                        className="btn-delete"
                                                        onClick={() =>
                                                            handleDelete(
                                                                student._id
                                                            )
                                                        }
                                                    >
                                                        🗑️ Xóa
                                                    </button>

                                                </td>

                                            </tr>
                                        ))
                                    )}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </main>

                <footer className="footer">
                    Student Management System © 2026
                    <br />
                    MERN Multi-Container • Frontend v2.0
                </footer>

            </div>
        </>
    );
}

export default App;
