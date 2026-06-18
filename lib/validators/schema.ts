import { z } from "zod";

export const transactionRowSchema = z.object({
  order_id: z.string().min(1, "order_id is required"),
  customer_name: z.string().min(1, "customer_name is required"),
  phone: z.string().min(1, "phone is required"),
  country_code: z.string().min(1, "country_code is required"),
  transaction_date: z.string().min(1, "transaction_date is required"),
  transaction_time: z.string().min(1, "transaction_time is required"),
  payment_mode: z.string().min(1, "payment_mode is required"),
  product_name: z.string().min(1, "product_name is required"),
  quantity: z.string().min(1, "quantity is required"),
  amount: z.string().min(1, "amount is required"),
});

export type TransactionRowInput = z.infer<typeof transactionRowSchema>;
