const express = require("express");
const UserController = require("./Controllers/UserController");
const BookController = require("./Controllers/BookController");
const LoanController = require("./Controllers/LoanController");

const app = express();
app.use(express.json());

const userController = new UserController();
const bookController = new BookController();
const loanController = new LoanController();


app.post("/users", (req, res) => userController.register(req, res));
app.get("/users/:id", (req, res) => userController.getUser(req, res));

app.post("/books", (req, res) => bookController.add(req, res));
app.post("/books/:id/borrow", (req, res) => bookController.borrow(req, res));
app.post("/loans/:id/return", (req, res) => bookController.return(req, res));

app.get("/loans/me", (req, res) => loanController.getMyLoans(req, res));
app.get("/loans/overdue", (req, res) => loanController.getOverdueLoans(req, res));

app.listen(3000, () => console.log("Server running on port 3000"));
