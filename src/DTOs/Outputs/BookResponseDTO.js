class BookResponseDTO {
    constructor({id, title, author, availableCopies}) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.availableCopies = availableCopies;
    }
}

module.exports = BookResponseDTO;