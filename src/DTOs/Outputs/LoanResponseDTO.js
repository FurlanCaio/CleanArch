class LoanResponseDTO {
    constructor({userId, bookId, borrowedAt, returnedAt}) {
        this.userId = userId;
        this.bookId = bookId;
        this.borrowedAt = borrowedAt;
        this.returnedAt = returnedAt;
    }
}

module.exports = LoanResponseDTO;