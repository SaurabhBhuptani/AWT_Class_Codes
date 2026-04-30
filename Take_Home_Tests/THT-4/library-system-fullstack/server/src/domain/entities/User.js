class User {
  constructor({ id, name, email, password, role, studentId }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
    this.studentId = studentId;
  }
}

module.exports = User;
