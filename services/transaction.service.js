import Transaction from "../db/models/transaction.model.js";

export async function createTransaction(req, res) {
  try {
    const { report_id, amount, payment_method } = req.body;

    const validMethods = ["credit_card", "paypal", "bank_transfer"];
    if (!validMethods.includes(payment_method)) {
      return res.status(400).json({ msg: "Invalid payment method" });
    }

    const transaction = new Transaction({
      user_id: req.user.id,
      report_id,
      amount,
      payment_method,
      status: "pending",
    });

    await transaction.save();
    res
      .status(201)
      .json({ msg: "Transaction initiated successfully", transaction });
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
}

export async function getTransactions(req, res) {
  try {
    const transactions = await Transaction.find({ user_id: req.user.id });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ msg: "Server Error" });
  }
}

export async function getTransaction(req, res) {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction)
      return res.status(404).json({ msg: "Transaction not found" });

    res.json(transaction);
  } catch (error) {
    res.status(500).json({ msg: "Server Error" });
  }
}

export async function updateTransaction(req, res) {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ msg: "Transaction not found" });
    }
    if (transaction.user_id.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Unauthorized" });
    }
    const { status } = req.body;
    transaction.status = status;
    await transaction.save();
    res.json(transaction);
  } catch (error) {
    res.status(500).json({ msg: "Server Error" });
  }
}

export async function deleteTransaction(req, res) {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ msg: "Transaction not found" });
    }
    if (transaction.user_id.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Unauthorized" });
    }
    await transaction.remove();
    res.json({ msg: "Transaction deleted successfully" });
  } catch (error) {
    res.status(500).json({ msg: "Server Error" });
  }
}
