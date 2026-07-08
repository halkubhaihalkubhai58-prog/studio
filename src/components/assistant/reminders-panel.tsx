'use client';

import { useState } from 'react';
import { Plus, Trash2, BellRing, CalendarClock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useReminders } from '@/hooks/use-reminders';

export function RemindersPanel() {
  const { reminders, add, toggle, remove } = useReminders();
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleAdd = () => {
    if (!title.trim()) return;
    add(title, dueDate.trim() || undefined);
    setTitle('');
    setDueDate('');
  };

  const pending = reminders.filter((r) => !r.done);
  const completed = reminders.filter((r) => r.done);

  return (
    <div className="flex flex-col gap-6 p-4 h-full overflow-y-auto">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAdd();
        }}
        className="flex flex-col gap-2"
      >
        <label htmlFor="reminder-title" className="text-sm text-muted-foreground">
          नया रिमाइंडर जोड़ें
        </label>
        <Input
          id="reminder-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="क्या याद रखना है?"
        />
        <div className="flex gap-2">
          <Input
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            placeholder="कब तक? (वैकल्पिक)"
            aria-label="कब तक करना है"
          />
          <Button type="submit" disabled={!title.trim()}>
            <Plus className="w-4 h-4 mr-1" aria-hidden="true" />
            जोड़ें
          </Button>
        </div>
      </form>

      {reminders.length === 0 ? (
        <div className="flex flex-col items-center gap-3 mt-8 text-center">
          <BellRing className="w-8 h-8 text-muted-foreground" aria-hidden="true" />
          <p className="text-sm text-muted-foreground text-pretty">
            अभी कोई रिमाइंडर नहीं है। ऊपर से जोड़ें या चैट में सहायक से कहें।
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {pending.length > 0 ? (
            <section aria-label="बाकी काम" className="flex flex-col gap-2">
              <h3 className="text-xs text-muted-foreground tracking-normal normal-case font-sans font-semibold">
                बाकी ({pending.length})
              </h3>
              {pending.map((r) => (
                <ReminderRow
                  key={r.id}
                  id={r.id}
                  title={r.title}
                  dueDate={r.dueDate}
                  done={r.done}
                  onToggle={toggle}
                  onDelete={remove}
                />
              ))}
            </section>
          ) : null}

          {completed.length > 0 ? (
            <section aria-label="पूरे हुए काम" className="flex flex-col gap-2">
              <h3 className="text-xs text-muted-foreground tracking-normal normal-case font-sans font-semibold">
                पूरे हुए ({completed.length})
              </h3>
              {completed.map((r) => (
                <ReminderRow
                  key={r.id}
                  id={r.id}
                  title={r.title}
                  dueDate={r.dueDate}
                  done={r.done}
                  onToggle={toggle}
                  onDelete={remove}
                />
              ))}
            </section>
          ) : null}
        </div>
      )}
    </div>
  );
}

function ReminderRow({
  id,
  title,
  dueDate,
  done,
  onToggle,
  onDelete,
}: {
  id: string;
  title: string;
  dueDate?: string;
  done: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2">
      <Checkbox
        checked={done}
        onCheckedChange={() => onToggle(id)}
        aria-label={done ? `"${title}" को अधूरा चिह्नित करें` : `"${title}" को पूरा चिह्नित करें`}
      />
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm leading-relaxed ${done ? 'line-through text-muted-foreground' : 'text-foreground'}`}
        >
          {title}
        </p>
        {dueDate ? (
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <CalendarClock className="w-3 h-3" aria-hidden="true" />
            {dueDate}
          </p>
        ) : null}
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(id)}
        className="text-muted-foreground hover:text-destructive shrink-0"
      >
        <Trash2 className="w-4 h-4" aria-hidden="true" />
        <span className="sr-only">{`"${title}" हटाएँ`}</span>
      </Button>
    </div>
  );
}
