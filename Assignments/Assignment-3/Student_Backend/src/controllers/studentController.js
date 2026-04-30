const { pool } = require("../config/db");

const mapStudent = (row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    age: row.age,
    course: row.course,
    academicYear: row.academic_year,
    phone: row.phone,
    address: row.address,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
});

const validateStudentPayload = (body) => {
    const errors = [];

    if (!body.name) errors.push({ field: "name", message: "Name is required" });
    if (!body.email) errors.push({ field: "email", message: "Email is required" });
    if (!body.age) errors.push({ field: "age", message: "Age is required" });
    if (!body.course) errors.push({ field: "course", message: "Course is required" });
    if (!body.academicYear)
        errors.push({ field: "academicYear", message: "Academic Year is required" });
    if (!body.phone) errors.push({ field: "phone", message: "Phone is required" });
    if (!body.address) errors.push({ field: "address", message: "Address is required" });

    return errors;
};

const getAllStudents = async (req, res, next) => {
    try {
        const search = (req.query.search || "").trim();

        let sql = "SELECT * FROM students";
        const params = [];

        if (search) {
            sql +=
                " WHERE name LIKE ? OR email LIKE ? OR course LIKE ? OR phone LIKE ?";
            const q = `%${search}%`;
            params.push(q, q, q, q);
        }

        sql += " ORDER BY id DESC";

        const [rows] = await pool.execute(sql, params);

        return res.status(200).json({
            success: true,
            count: rows.length,
            data: rows.map(mapStudent),
        });
    } catch (error) {
        next(error);
    }
};

const getStudentById = async (req, res, next) => {
    try {
        const [rows] = await pool.execute("SELECT * FROM students WHERE id = ?", [
            req.params.id,
        ]);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        return res.status(200).json({
            success: true,
            data: mapStudent(rows[0]),
        });
    } catch (error) {
        next(error);
    }
};

const createStudent = async (req, res, next) => {
    try {
        const errors = validateStudentPayload(req.body);
        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors,
            });
        }

        const { name, email, age, course, academicYear, phone, address } = req.body;
        const ageNumber = Number(age);

        if (!Number.isInteger(ageNumber) || ageNumber <= 0) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: [{ field: "age", message: "Age must be a valid number" }],
            });
        }

        const [existing] = await pool.execute(
            "SELECT id FROM students WHERE email = ?",
            [email.trim()]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Validation failed",
                errors: [{ field: "email", message: "Email already exists" }],
            });
        }

        const [result] = await pool.execute(
            `INSERT INTO students
       (name, email, age, course, academic_year, phone, address)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                name.trim(),
                email.trim(),
                ageNumber,
                course.trim(),
                academicYear.trim(),
                phone.trim(),
                address.trim(),
            ]
        );

        const [rows] = await pool.execute("SELECT * FROM students WHERE id = ?", [
            result.insertId,
        ]);

        return res.status(201).json({
            success: true,
            message: "Student created successfully",
            data: mapStudent(rows[0]),
        });
    } catch (error) {
        next(error);
    }
};

const updateStudent = async (req, res, next) => {
    try {
        const errors = validateStudentPayload(req.body);
        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors,
            });
        }

        const { name, email, age, course, academicYear, phone, address } = req.body;
        const ageNumber = Number(age);

        if (!Number.isInteger(ageNumber) || ageNumber <= 0) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: [{ field: "age", message: "Age must be a valid number" }],
            });
        }

        const [duplicateEmail] = await pool.execute(
            "SELECT id FROM students WHERE email = ? AND id <> ?",
            [email.trim(), req.params.id]
        );

        if (duplicateEmail.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Validation failed",
                errors: [{ field: "email", message: "Email already exists" }],
            });
        }

        const [result] = await pool.execute(
            `UPDATE students
       SET name = ?, email = ?, age = ?, course = ?, academic_year = ?, phone = ?, address = ?
       WHERE id = ?`,
            [
                name.trim(),
                email.trim(),
                ageNumber,
                course.trim(),
                academicYear.trim(),
                phone.trim(),
                address.trim(),
                req.params.id,
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        const [rows] = await pool.execute("SELECT * FROM students WHERE id = ?", [
            req.params.id,
        ]);

        return res.status(200).json({
            success: true,
            message: "Student updated successfully",
            data: mapStudent(rows[0]),
        });
    } catch (error) {
        next(error);
    }
};

const deleteStudent = async (req, res, next) => {
    try {
        const [result] = await pool.execute("DELETE FROM students WHERE id = ?", [
            req.params.id,
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Student deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent,
};