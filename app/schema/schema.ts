// app/schema/schema.ts
import { z } from "zod";

export const signUpSchema = z.object({
  name: z
    .string()
    .min(2, { message: "姓名至少需要 2 个字符" })
    .max(50, { message: "姓名不能超过 50 个字符" }),
  email: z.string().email({ message: "请输入有效的邮箱地址" }),
  password: z.string().min(8, { message: "密码至少需要 8 位" }),
});
