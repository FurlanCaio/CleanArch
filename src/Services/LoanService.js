class getUserLoans {
    constructor(loanRepository) {
        this.loanRepository = loanRepository;
    }

    async execute(user) {
        return await this.loanRepository.findByUserId(user.id);
    }
}

class getOverdueLoans {
    constructor(loanRepository) {
        this.loanRepository = loanRepository;
    }

    async execute(adminUser) {
        if(!adminUser.canAcessAdmin()) {
            throw new Error('Only admin users can access overdue loans.');
        }
        const now = new Date();
        const all = await this.loanRepository.findAll();
        return all.filter(loan => {
            const dueDate = new Date(loan.borrowedAt);
            dueDate.setDate(dueDate.getDate() + 14);
            return loan.isActive() && dueDate < now;
        });
    }
}

module.exports = {
    getUserLoans,
    getOverdueLoans
}