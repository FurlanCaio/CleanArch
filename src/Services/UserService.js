class registerUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    execute(userData) {
        if(!userData.name || !userData.email) {
            throw new Error('Name and email are required to register a user.');
        }
        const user = this.userRepository.create(userData);
        return this.userRepository.save(user);
    }
}

class deactivateUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    execute(adminUser, targetUser) {
        if (!adminUser.canAcessAdmin()) {
            throw new Error('Only admin users can deactivate accounts.');
        }

        targetUser.isActive = false;
        return this.userRepository.save(targetUser);
    } 
}

module.exports = {
    registerUser,
    deactivateUser
}