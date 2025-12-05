export class User {
    constructor(id, email, name, role = 'student', isPremium = false) {
        this.id = id;
        this.email = email;
        this.name = name;
        this.role = role; // 'student', 'admin', 'kitchen'
        this.isPremium = isPremium;
    }
}
