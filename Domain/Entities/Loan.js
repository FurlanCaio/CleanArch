class Loan {
    constructor(id, userId, bookId, borrowedAt, returnedAt) {
        this.id = id;
        this.userId = userId;
        this.bookId = bookId;
        this.borrowedAt = borrowedAt || new Date();
        this.returnedAt = returnedAt || null;
    }

    isActive() {
        return this.returnedAt === null;
    }
}

module.exports = Loan;