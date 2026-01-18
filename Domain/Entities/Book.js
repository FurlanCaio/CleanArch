class Book {
    constructor(id, title, author, availableCopies) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.availableCopies = availableCopies || 0;
    }

    canBeBorrowed() {
        return this.availableCopies > 0;
    }

    borrow() {
        return this.availableCopies > 0 ? this.availableCopies-- : this.availableCopies;
    }

    return() {
        return this.availableCopies++;
    }
}

module.exports = Book;