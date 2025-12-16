import express from "express";
import { sql } from "../config/db.js";
import {getTransactionById,createTransaction, deleteTransaction, getSummaryByUserId} from "../controller/transactionController.js"

const router = express.Router();

router.get("/:user_id", getTransactionById);

router.post("/", createTransaction)

router.delete("/:id", deleteTransaction)

router.get("/summary/:userId",getSummaryByUserId)

export default router;