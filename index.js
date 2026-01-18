import express from "express";
import cors from "cors";
import midtransClient from "midtrans-client";
import dotenv from "dotenv";

dotenv.config();

const app = express();

/**
 * EXPRESS 5 SAFE CORS
 * - TIDAK pakai app.options
 * - TIDAK pakai wildcard route
 */
app.use(cors());
app.use(express.json());

const snap = new midtransClient.Snap({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY,
});

app.post("/create-transaction", async (req, res) => {
  try {
    const { nama, nominal } = req.body;

    if (!nama || !nominal) {
      return res.status(400).json({ message: "Data tidak lengkap" });
    }

    const parameter = {
      transaction_details: {
        order_id: "DONASI-" + Date.now(),
        gross_amount: Number(nominal),
      },
      customer_details: {
        first_name: nama,
      },
    };

    const transaction = await snap.createTransaction(parameter);

    res.json({ token: transaction.token });
  } catch (err) {
    console.error("MIDTRANS ERROR:", err);
    res.status(500).json({ message: "Midtrans error" });
  }
});

app.listen(5000, () => {
  console.log("✅ Backend Midtrans running on port 5000");
});
