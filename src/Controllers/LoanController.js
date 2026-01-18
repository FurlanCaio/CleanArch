const { getUserLoans, getOverdueLoans } = require("../Services/LoanService");
const LoanRepositoryImpl = require("../../Domain/Repositories/LoanRepository");

const loanRepository = new LoanRepositoryImpl();

const getUserLoansService = new getUserLoans(loanRepository);
const getOverdueLoansService = new getOverdueLoans(loanRepository);

class LoanController {
  async getMyLoans(req, res) {
    try {
      const user = req.user;
      const loans = await getUserLoansService.execute(user);

      res.status(200).json(loans);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
  
  async getOverdueLoans(req, res) {
    try {
      const adminUser = req.user;
      const loans = await getOverdueLoansService.execute(adminUser);

      res.status(200).json(loans);
    } catch (error) {
      res.status(403).json({ error: error.message });
    }
  }
}

module.exports = LoanController;
