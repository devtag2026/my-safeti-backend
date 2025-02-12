import * as transactionService from "../services/transaction.service.js";

export async function createTransaction(req, res) {
  try {
    return await transactionService.createTransaction(req, res);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function getTransactions(req, res) {
  try {
    return await transactionService.getTransactions(req, res);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function getTransaction(req, res) {
  try {
    return await transactionService.getTransaction(req, res);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function updateTransaction(req, res) {
  try {
    return await transactionService.updateTransaction(req, res);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function deleteTransaction(req, res) {
  try {
    return await transactionService.deleteTransaction(req, res);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}
