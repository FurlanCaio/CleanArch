class User {
    constructor({id, name, email, role, isActive}) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.role = role;
        this.isActive = isActive || false;
    }

    canBorrow() {
        return this.isActive
    }

    canAcessAdmin() {
        return this.role === 'admin';
    }

}

module.exports = User;