class AddBookDTO{
  constructor({ title, author, copies}) {
    this.title = title;
    this.author = author;
    this.copies = copies;
  }
}

module.exports = AddBookDTO;