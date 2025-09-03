import * as paymentDetailsService from "../services/paymentDetails.service.js";

export const savePaymentDetails = async (req, res) => {
  try {
    const userId = req.user.id; 
    const { accountName, bsb, accountNumber } = req.body;

    if (!accountName || !bsb || !accountNumber) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const paymentDetails = await paymentDetailsService.createOrUpdatePaymentDetails(userId, {
      accountName,
      bsb,
      accountNumber,
    });

    res.status(200).json({
      message: "Payment details saved successfully",
      data: paymentDetails,
    });
  } catch (error) {
    res.status(500).json({ message: "Error saving payment details", error: error.message });
  }
};

export const getPaymentDetails = async (req, res) => {
  try {
    const userId = req.user.id;

    const paymentDetails = await paymentDetailsService.getPaymentDetailsByUser(userId);

    if (!paymentDetails) {
      return res.status(404).json({ message: "No payment details found" });
    }

    res.status(200).json({ data: paymentDetails });
  } catch (error) {
    res.status(500).json({ message: "Error fetching payment details", error: error.message });
  }
};
