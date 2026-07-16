import { z } from "zod";

export const rfqSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  company: z.string().trim().min(2, "Please enter your company name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  country: z.string().trim().min(2, "Please tell us your country.").max(80),
  productInterest: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please add a few details about your requirement.").max(2000),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot field
});

export type RfqFormValues = z.infer<typeof rfqSchema>;
