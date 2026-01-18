class addBook {
    constructor(bookRepository) {
        this.bookRepository = bookRepository;
    }

    async execute(adminUser, bookData) {
        if (!adminUser.canAcessAdmin()) {
            throw new Error('Only admin users can add books.');
        }

        const book = this.bookRepository.create(bookData);
        return await this.bookRepository.save(book);

    }
}

class borrowBook {
    constructor(bookRepository, loanRepository) {
        this.bookRepository = bookRepository;
        this.loanRepository = loanRepository;
    }

    async execute(user, bookId) {
        const book = await this.bookRepository.findById(bookId);
        if (!book) {
            throw new Error('Book not found.');
        }

        if (!user.canBorrow()) {
            throw new Error('User is not allowed to borrow books.');
        }

        if (!book.canBeBorrowed()) {
            throw new Error('No available copies to borrow.');
        }

        book.borrow();
        await this.bookRepository.save(book);
    }
}

class returnBook {
    constructor(bookRepository, loanRepository) {
        this.bookRepository = bookRepository;
        this.loanRepository = loanRepository;
    }

    async execute(user, loanId) {
        const loan = await this.loanRepository.findById(loanId);
        if (!loan) {
            throw new Error('Loan record not found.');
        }
        if (loan.userId !== user.id) {
            throw new Error('User did not borrow this book.');
        }
        if (!loan.isActive()) {
            throw new Error('This book has already been returned.');
        }

        const book = await this.bookRepository.findById(loan.bookId);
        book.return();
        await this.bookRepository.save(book);
    }
}

module.exports = {
    addBook,
    borrowBook,
    returnBook
}