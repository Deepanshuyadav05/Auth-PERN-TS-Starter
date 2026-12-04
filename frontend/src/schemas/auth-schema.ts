import { z } from "zod";

export const loginSchema = z.object({
    email: z.email("Invalid email address"),
    password: z.string()
        .min(8, "Password must be at least 8 characters")
        .max(68, "Password must be at most 68 characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;