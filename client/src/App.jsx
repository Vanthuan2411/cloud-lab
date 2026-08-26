import { useEffect, useState } from "react";

function App() {
    const [students, setStudents] = useState([]);

    const [form, setForm] = useState({
        studentId: "",
        name: "",
        email: ""
    });

    // ID sinh viên đang được chỉnh sửa
    const [editingId, setEditingId] = useState(null);

    // ==============================
    // LẤY DANH SÁCH SINH VIÊN
    // ==============================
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

    // ==============================
    // XỬ LÝ THAY ĐỔI FORM
    // ==============================
    const handleChange = (event) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    };

    // ==============================
    // THÊM / CẬP NHẬT SINH VIÊN
    // ==============================
    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            let response;

            // ==============================
            // CẬP NHẬT SINH VIÊN
            // ==============================
            if (editingId) {
                response = await fetch(
                    `/api/students/${editingId}`,
                    {
                        method: "PUT",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify(form)
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        "Cập nhật sinh viên thất bại"
                    );
                }

                alert("Cập nhật sinh viên thành công!");
            }

            // ==============================
            // THÊM SINH VIÊN
            // ==============================
            else {
                response = await fetch("/api/students", {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(form)
                });

                if (!response.ok) {
                    throw new Error(
                        "Thêm sinh viên thất bại"
                    );
                }

                alert("Thêm sinh viên thành công!");
            }

            // Xóa dữ liệu form
            setForm({
                studentId: "",
                name: "",
                email: ""
            });

            // Thoát chế độ chỉnh sửa
            setEditingId(null);

            // Load lại danh sách
            await loadStudents();

        } catch (error) {
            console.error("Lỗi:", error);
            alert(error.message);
        }
    };

    // ==============================
    // BẮT ĐẦU CHỈNH SỬA
    // ==============================
    const handleEdit = (student) => {
        setEditingId(student._id);

        setForm({
            studentId: student.studentId,
            name: student.name,
            email: student.email
        });
    };

    // ==============================
    // HỦY CHỈNH SỬA
    // ==============================
    const handleCancelEdit = () => {
        setEditingId(null);

        setForm({
            studentId: "",
            name: "",
            email: ""
        });
    };

    // ==============================
    // XÓA SINH VIÊN
    // ==============================
    const handleDelete = async (id) => {
        // Hỏi xác nhận trước khi xóa
        const confirmDelete = window.confirm(
            "Bạn có chắc chắn muốn xóa sinh viên này không?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const response = await fetch(
                `/api/students/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error(
                    "Xóa sinh viên thất bại"
                );
            }

            alert("Xóa sinh viên thành công!");

            // Nếu đang sửa sinh viên vừa xóa
            if (editingId === id) {
                setEditingId(null);

                setForm({
                    studentId: "",
                    name: "",
                    email: ""
                });
            }

            // Load lại danh sách
            await loadStudents();

        } catch (error) {
            console.error("Lỗi:", error);
            alert(error.message);
        }
    };

    return (
        <div style={{ padding: "30px" }}>

            <h1>Quản lý sinh viên</h1>

            {/* ==============================
                FORM THÊM / CẬP NHẬT
            ============================== */}

            <h2>
                {editingId
                    ? "Chỉnh sửa sinh viên"
                    : "Thêm sinh viên"}
            </h2>

            <form onSubmit={handleSubmit}>

                {/* MSSV */}
                <div>
                    <label>MSSV: </label>

                    <input
                        type="text"
                        name="studentId"
                        value={form.studentId}
                        onChange={handleChange}
                        required
                    />
                </div>

                <br />

                {/* HỌ TÊN */}
                <div>
                    <label>Họ tên: </label>

                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <br />

                {/* EMAIL */}
                <div>
                    <label>Email: </label>

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <br />

                {/* NÚT THÊM / CẬP NHẬT */}
                <button type="submit">
                    {editingId
                        ? "Cập nhật sinh viên"
                        : "Thêm sinh viên"}
                </button>

                {/* NÚT HỦY */}
                {editingId && (
                    <button
                        type="button"
                        onClick={handleCancelEdit}
                        style={{
                            marginLeft: "10px"
                        }}
                    >
                        Hủy
                    </button>
                )}

            </form>

            <hr />

            {/* ==============================
                DANH SÁCH SINH VIÊN
            ============================== */}

            <h2>Danh sách sinh viên</h2>

            <table
                border="1"
                cellPadding="10"
                cellSpacing="0"
            >
                <thead>
                    <tr>
                        <th>MSSV</th>
                        <th>Họ tên</th>
                        <th>Email</th>
                        <th>Thao tác</th>
                    </tr>
                </thead>

                <tbody>

                    {students.length === 0 ? (
                        <tr>
                            <td
                                colSpan="4"
                                style={{
                                    textAlign: "center"
                                }}
                            >
                                Chưa có sinh viên
                            </td>
                        </tr>
                    ) : (
                        students.map((student) => (
                            <tr key={student._id}>

                                <td>
                                    {student.studentId}
                                </td>

                                <td>
                                    {student.name}
                                </td>

                                <td>
                                    {student.email}
                                </td>

                                <td>

                                    {/* NÚT SỬA */}
                                    <button
                                        onClick={() =>
                                            handleEdit(student)
                                        }
                                    >
                                        Sửa
                                    </button>

                                    {/* NÚT XÓA */}
                                    <button
                                        onClick={() =>
                                            handleDelete(
                                                student._id
                                            )
                                        }
                                        style={{
                                            marginLeft: "10px"
                                        }}
                                    >
                                        Xóa
                                    </button>

                                </td>

                            </tr>
                        ))
                    )}

                </tbody>
            </table>

        </div>
    );
}

export default App;