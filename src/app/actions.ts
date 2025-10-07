"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters long."),
});

type ContactFormState = {
  message: string;
  success: boolean;
};

export async function submitContactForm(
  values: z.infer<typeof contactSchema>
): Promise<ContactFormState> {
  const validatedFields = contactSchema.safeParse(values);

  if (!validatedFields.success) {
    const firstError = Object.values(validatedFields.error.flatten().fieldErrors)[0]?.[0];
    return {
      message: firstError || "Invalid input. Please check the form.",
      success: false,
    };
  }

  try {
    // Here you would integrate with an email sending service like Resend, SendGrid, etc.
    // For this example, we'll just log it to the console and simulate a success.
    console.log("New contact form submission:");
    console.log(validatedFields.data);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return { message: "Success! Your message has been sent.", success: true };
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return { message: "An unexpected error occurred. Please try again later.", success: false };
  }
}
