import { useEffect, useState } from "react";

function App() {
    const [students, setStudents] = useState([]);

    const [form, setForm] = useState({
        studentId: "",
        name: "",
        email: ""
    });

    const loadStudents = async () => {
        try {
            const response = await fetch("/api/students");

            const data = await response.json();

            setStudents(data);
        } catch (error) {
            console.error("Lỗi:", error);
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
        const response = await fetch("/api/students", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(form)
        });

        if (!response.ok) {
            throw new Error("Thêm sinh viên thất bại");
        }

        setForm({
            studentId: "",
            name: "",
            email: ""
        });

        await loadStudents();
    } catch (error) {
        console.error("Lỗi:", error);
        alert(error.message);
    }
};

    return (
        <div style={{ padding: "30px" }}>
            <h1>Quản lý sinh viên</h1>

            <h2>Thêm sinh viên</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>MSSV: </label>

                    <input
                        type="text"
                        name="studentId"
                        value={form.studentId}
                        onChange={handleChange}
                    />
                </div>

                <br />

                <div>
                    <label>Họ tên: </label>

                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                    />
                </div>

                <br />

                <div>
                    <label>Email: </label>

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                    />
                </div>

                <br />

                <button type="submit">
                    Thêm sinh viên
                </button>
            </form>

            <hr />

            <h2>Danh sách sinh viên</h2>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>MSSV</th>
                        <th>Họ tên</th>
                        <th>Email</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student._id}>
                            <td>{student.studentId}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default App;