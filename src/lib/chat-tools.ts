import { tool, type InferUITools, type UIDataTypes, type UIMessage } from 'ai';
import { z } from 'zod';

// All tools are client-side (no execute) — they run in the browser via onToolCall
export const chatTools = {
  upiLinkBanao: tool({
    description:
      'उपयोगकर्ता के लिए UPI पेमेंट लिंक और QR कोड बनाएँ। UPI ID अनिवार्य है।',
    inputSchema: z.object({
      upiId: z.string().describe('प्राप्तकर्ता की UPI ID, जैसे naam@upi'),
      naam: z.string().optional().describe('प्राप्तकर्ता का नाम (वैकल्पिक)'),
      amount: z
        .number()
        .positive()
        .optional()
        .describe('राशि रुपये में (वैकल्पिक)'),
      note: z.string().optional().describe('भुगतान का नोट/कारण (वैकल्पिक)'),
    }),
    outputSchema: z.string(),
  }),
  reminderJodo: tool({
    description: 'उपयोगकर्ता की सूची में नया रिमाइंडर/काम जोड़ें।',
    inputSchema: z.object({
      title: z.string().describe('रिमाइंडर का शीर्षक/विवरण'),
      dueDate: z
        .string()
        .optional()
        .describe('कब तक करना है (वैकल्पिक, जैसे "कल शाम 5 बजे")'),
    }),
    outputSchema: z.string(),
  }),
  remindersDikhao: tool({
    description: 'उपयोगकर्ता के सभी रिमाइंडर/काम की सूची प्राप्त करें।',
    inputSchema: z.object({}),
    outputSchema: z.string(),
  }),
};

export type SahayakUIMessage = UIMessage<
  never,
  UIDataTypes,
  InferUITools<typeof chatTools>
>;
