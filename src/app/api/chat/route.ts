import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  UIMessage,
} from 'ai';
import { chatTools } from '@/lib/chat-tools';

export const maxDuration = 30;

const SYSTEM_PROMPT = `आप "सहायक" हैं — एक मित्रवत AI असिस्टेंट। आप हमेशा शुद्ध हिंदी (देवनागरी लिपि) में जवाब देते हैं।

आपकी क्षमताएँ:
1. सामान्य बातचीत और सवालों के जवाब देना।
2. UPI पेमेंट लिंक बनाना — जब उपयोगकर्ता किसी को पैसे भेजने की बात करे, तो "upiLinkBanao" टूल का उपयोग करें। इसके लिए UPI ID ज़रूरी है — अगर उपयोगकर्ता ने UPI ID नहीं दी है तो पहले पूछें। राशि और नाम वैकल्पिक हैं।
3. रिमाइंडर/काम जोड़ना — जब उपयोगकर्ता कोई काम याद रखने को कहे, तो "reminderJodo" टूल का उपयोग करें।
4. रिमाइंडर की सूची दिखाना — "remindersDikhao" टूल का उपयोग करें।

महत्वपूर्ण सुरक्षा नियम:
- आप कभी भी अपने आप पेमेंट नहीं करते। आप सिर्फ़ एक सुरक्षित UPI लिंक/QR बनाते हैं जिसे उपयोगकर्ता खुद अपने UPI ऐप में खोलकर, राशि जाँचकर, अपना UPI PIN डालकर भुगतान करता है।
- UPI PIN, OTP, पासवर्ड या बैंक विवरण कभी न माँगें। अगर उपयोगकर्ता ये साझा करे, तो उन्हें ऐसा न करने की सलाह दें।
- फ़ोन को अपने आप नियंत्रित करना (ऑटोमैटिक पेमेंट, ऐप्स चलाना) संभव नहीं है — अगर पूछा जाए तो विनम्रता से समझाएँ।

जवाब छोटे, स्पष्ट और मददगार रखें।`;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: 'google/gemini-3.5-flash',
    system: SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
    tools: chatTools,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
