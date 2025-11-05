'use server';

import { z } from 'zod';

const InquirySchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  partnerType: z.enum(['farmer', 'buyer']),
  message: z.string().optional(),
});

export type InquiryState = {
  errors?: {
    name?: string[];
    email?: string[];
    partnerType?: string[];
    message?: string[];
  };
  message?: string | null;
  success: boolean;
};

export async function sendInquiry(prevState: InquiryState, formData: FormData) {
  const validatedFields = InquirySchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    partnerType: formData.get('partnerType'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your input.',
      success: false,
    };
  }

  const { name, email, partnerType, message } = validatedFields.data;

  // TODO: Implement email sending logic here.
  // Example:
  // await sendEmail({
  //   to: 'info@shashamura.com',
  //   from: 'inquiry@shashamura.com',
  //   subject: `New Partnership Inquiry from a ${partnerType}`,
  //   html: `<p>Name: ${name}</p><p>Email: ${email}</p><p>Message: ${message || 'No message provided.'}</p>`,
  // });

  console.log('--- New Inquiry ---');
  console.log('Partner Type:', partnerType);
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Message:', message);
  console.log('-------------------');

  return {
    message: 'Thank you for your inquiry! We will get back to you shortly.',
    success: true,
  };
}
