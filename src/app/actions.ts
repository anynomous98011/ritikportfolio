"use server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export type FormState = {
  message: string;
  status: "success" | "error" | "idle";
};

export async function submitContactForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    const errorMessages = validatedFields.error.errors.map(e => e.message).join(' ');
    return {
      message: `Please correct the following errors: ${errorMessages}`,
      status: "error",
    };
  }

  try {
    // In a real app, you'd send an email here using a service like Resend or Nodemailer.
    // For this portfolio, we'll just log it to the console to demonstrate functionality.
    console.log("New Contact Form Submission:");
    console.log("Name:", validatedFields.data.name);
    console.log("Email:", validatedFields.data.email);
    console.log("Message:", validatedFields.data.message);
    
    return {
      message: "Thank you for your message! I'll get back to you soon.",
      status: "success",
    };
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return {
      message: "Something went wrong on our end. Please try again later.",
      status: "error",
    };
  }
}
