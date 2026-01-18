const { addBook, borrowBook, returnBook } = require("../Services/BookService");

const BookRepositoryImpl = require("../../Domain/Repositories/BookRepository");
const LoanRepositoryImpl = require("../../Domain/Repositories/LoanRepository");

const bookRepository = new BookRepositoryImpl();
const loanRepository = new LoanRepositoryImpl();

const addBookService = new addBook(bookRepository);
const borrowBookService = new borrowBook(bookRepository, loanRepository);
const returnBookService = new returnBook(bookRepository, loanRepository);

class BookController {

  async add(req, res) {
    try {
      const adminUser = req.user;
      const bookData = req.body;

      const book = await addBookService.execute(adminUser, bookData);
      res.status(201).json(book);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async borrow(req, res) {
    try {
      const user = req.user;
      const { id: bookId } = req.params;

      await borrowBookService.execute(user, bookId);
      res.status(200).json({ message: "Book borrowed successfully" });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async return(req, res) {
    try {
      const user = req.user;
      const { id: loanId } = req.params;

      await returnBookService.execute(user, loanId);
      res.status(200).json({ message: "Book returned successfully" });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = BookController;
