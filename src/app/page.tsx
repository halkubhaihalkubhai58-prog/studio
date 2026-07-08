import { Bot, MessageSquare, BellRing, IndianRupee } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChatPanel } from '@/components/assistant/chat-panel';
import { RemindersPanel } from '@/components/assistant/reminders-panel';
import { UpiGenerator } from '@/components/assistant/upi-generator';

export default function Home() {
  return (
    <main className="min-h-dvh flex justify-center bg-background">
      <div className="w-full max-w-2xl flex flex-col h-dvh">
        <header className="flex items-center gap-3 border-b border-border px-4 py-3">
          <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center">
            <Bot className="w-5 h-5 text-primary" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-normal normal-case font-sans text-foreground">
              सहायक
            </h1>
            <p className="text-xs text-muted-foreground">
              आपका निजी AI असिस्टेंट — चैट, रिमाइंडर और UPI लिंक
            </p>
          </div>
        </header>

        <Tabs defaultValue="chat" className="flex-1 flex flex-col min-h-0">
          <TabsList className="grid grid-cols-3 mx-4 mt-3">
            <TabsTrigger value="chat" className="gap-1.5">
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              चैट
            </TabsTrigger>
            <TabsTrigger value="reminders" className="gap-1.5">
              <BellRing className="w-4 h-4" aria-hidden="true" />
              रिमाइंडर
            </TabsTrigger>
            <TabsTrigger value="upi" className="gap-1.5">
              <IndianRupee className="w-4 h-4" aria-hidden="true" />
              UPI
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="flex-1 min-h-0 mt-2">
            <ChatPanel />
          </TabsContent>
          <TabsContent value="reminders" className="flex-1 min-h-0 mt-2">
            <RemindersPanel />
          </TabsContent>
          <TabsContent value="upi" className="flex-1 min-h-0 mt-2">
            <UpiGenerator />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
