import * as z from "zod";

export const questionTopics = [
  "Room categories",
  "Property facilities",
  "Dining information",
  "Location and directions",
  "Nearby attractions",
  "General property question",
] as const;

export const generalEnquirySchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters"),
  email: z
    .string()
    .min(1, "Please enter an email address")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .optional()
    .refine((val) => {
      if (!val || val.trim() === "") return true;
      return /^(?:\+91|91)?[-\s]?[6-9]\d{9}$/.test(val.trim());
    }, "Please enter a valid 10-digit mobile number if providing phone"),
  questionTopic: z.enum(questionTopics, {
    message: "Please select a question topic",
  }),
  message: z
    .string()
    .min(5, "Please enter your question (at least 5 characters)")
    .max(1000, "Message must not exceed 1000 characters"),
  privacyAcknowledgement: z.boolean().refine((val) => val === true, {
    message: "You must acknowledge and agree to the Privacy Policy",
  }),
  sourcePage: z.string().default("/"),
});

export type GeneralEnquiryValues = z.infer<typeof generalEnquirySchema>;

export const enquiryFormSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters"),
  mobile: z
    .string()
    .min(10, "Mobile number must be at least 10 digits")
    .regex(/^(?:\+91|91)?[-\s]?[6-9]\d{9}$/, "Please enter a valid Indian mobile number"),
  email: z
    .string()
    .min(1, "Please enter an email address")
    .email("Please enter a valid email address"),
  checkInDate: z
    .string()
    .min(1, "Please select a check-in date")
    .refine((date) => {
      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selectedDate >= today;
    }, "Check-in date cannot be in the past"),
  checkOutDate: z
    .string()
    .min(1, "Please select a check-out date")
    .refine((date) => {
      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selectedDate >= today;
    }, "Check-out date cannot be in the past"),
  adults: z
    .number()
    .int("Must be a whole number")
    .min(1, "Must have at least 1 adult")
    .max(50, "Max 50 adults"),
  children: z
    .number()
    .int("Must be a whole number")
    .min(0, "Cannot be negative")
    .max(50, "Max 50 children"),
  rooms: z
    .number()
    .int("Must be a whole number")
    .min(1, "Must have at least 1 room")
    .max(50, "Max 50 rooms"),
  accommodationPreference: z.string().min(1, "Please select a room preference"),
  requirement: z
    .string()
    .max(300, "Requirement must not exceed 300 characters")
    .optional(),
  sourcePage: z.string().default("/"),
});

export type EnquiryFormValues = z.infer<typeof enquiryFormSchema>;
