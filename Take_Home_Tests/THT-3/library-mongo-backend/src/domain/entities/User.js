class User {
  constructor({ name, email, password, role = "student", studentId = null }) {
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
    this.studentId = studentId;
  }
}

module.exports = User;
