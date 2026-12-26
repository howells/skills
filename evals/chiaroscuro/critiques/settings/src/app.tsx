import { clsx } from "clsx";
import { Check, Lock } from "lucide-react";
import { useEffect, useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { Button } from "./components/button";
import { Shell } from "./components/shell";
import {
  contact,
  notificationSettings,
  quietHours,
  saveSettings,
  type Channel,
  type NotificationSetting,
} from "./data";

const channels: { key: Channel; label: string }[] = [
  { key: "email", label: "Email" },
  { key: "sms", label: "Text" },
  { key: "push", label: "Push" },
];

const groups = [...new Set(notificationSettings.map((setting) => setting.group))];

const sectionColumns = "md:grid md:grid-cols-[--spacing(44)_minmax(0,1fr)]";
const channelColumns =
  "grid min-w-lg grid-cols-[minmax(0,1fr)_repeat(3,--spacing(13))] sm:grid-cols-[minmax(0,1fr)_repeat(3,--spacing(24))]";

type Draft = Parameters<typeof saveSettings>[0];
type SaveState = "idle" | "saving" | "saved" | "failed";

/** Fills its positioned parent, so the whole cell or row is the target. */
function Checkbox({ locked, ...props }: { locked?: boolean } & Omit<ComponentProps<"input">, "type" | "className">) {
  const Icon = locked ? Lock : Check;
  return (
    <>
      <input
        type="checkbox"
        disabled={locked}
        className="peer absolute inset-0 size-full cursor-pointer scroll-mt-16 scroll-mb-24 appearance-none outline-none disabled:cursor-not-allowed"
        {...props}
      />
      <span
        aria-hidden="true"
        className={clsx(
          "pointer-events-none grid size-5 shrink-0 place-items-center rounded-sm outline-offset-2 outline-brand peer-focus-visible:outline-2 forced-colors:border",
          "bg-surface text-transparent inset-ring inset-ring-control",
          locked
            ? "peer-checked:bg-line peer-checked:text-ink peer-checked:inset-ring-0"
            : "peer-checked:bg-brand peer-checked:text-white peer-checked:inset-ring-0",
        )}
      >
        <Icon className={locked ? "size-3" : "size-3.5"} strokeWidth={locked ? 2.5 : 3} />
      </span>
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={clsx(sectionColumns, "pt-4")}>
      <h2 id={id} className="py-3.5 text-[17px] font-bold max-md:pb-1">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function SettingRow({
  setting,
  onToggle,
}: {
  setting: NotificationSetting;
  onToggle: (channel: Channel, on: boolean) => void;
}) {
  return (
    <li className={clsx(channelColumns, "border-b border-line last:border-b-0")}>
      <div className="py-3.5 pr-3 text-[13px]">
        {setting.label}
      </div>
      {channels.map(({ key, label }) => {
        const locked = setting.locked && key === "email";
        return (
          <div key={key} className="relative flex min-h-12 justify-center pt-3.5">
            <Checkbox
              locked={locked}
              checked={setting.channels[key]}
              onChange={(event) => onToggle(key, event.target.checked)}
              aria-label={label}
            />
          </div>
        );
      })}
    </li>
  );
}

function TimeField({
  label,
  error,
  ...props
}: { label: string; error?: string } & Omit<ComponentProps<"input">, "type" | "className">) {
  const errorId = useId();
  return (
    <div className="w-32 text-sm">
      <label className="grid gap-1.5">
        {label}
        <input
          type="time"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="h-10 w-full scroll-mb-24 rounded-none bg-surface px-3 tabular-nums inset-ring inset-ring-control outline-brand focus-visible:outline-2 focus-visible:-outline-offset-1 disabled:bg-canvas disabled:text-muted disabled:inset-ring-line aria-invalid:inset-ring-danger max-sm:text-base"
          {...props}
        />
      </label>
      {error && (
        <p id={errorId} className="pt-1.5 text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

function timeErrors({ enabled, from, to }: Draft["quietHours"]): { from?: string; to?: string } {
  if (!enabled) return {};
  return {
    from: from ? undefined : "Enter a time",
    to: !to ? "Enter a time" : to === from ? "Choose a different time" : undefined,
  };
}

export function App() {
  const [draft, setDraft] = useState<Draft>({ settings: notificationSettings, quietHours });
  const [saved, setSaved] = useState(draft);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [showErrors, setShowErrors] = useState(false);
  const fromRef = useRef<HTMLInputElement>(null);
  const toRef = useRef<HTMLInputElement>(null);

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);
  const errors = timeErrors(draft.quietHours);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function toggleChannel(settingKey: string, channel: Channel, on: boolean) {
    setDraft((current) => ({
      ...current,
      settings: current.settings.map((setting) =>
        setting.key === settingKey ? { ...setting, channels: { ...setting.channels, [channel]: on } } : setting,
      ),
    }));
  }

  function changeQuietHours(change: Partial<Draft["quietHours"]>) {
    const quietHours = { ...draft.quietHours, ...change };
    setDraft((current) => ({ ...current, quietHours }));
    setSaved((current) => ({ ...current, quietHours }));
    void saveSettings({ ...saved, quietHours });
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    if (saveState === "saving") return;
    if (errors.from || errors.to) {
      setShowErrors(true);
      (errors.from ? fromRef : toRef).current?.focus();
      return;
    }
    setShowErrors(false);
    setSaveState("saving");
    try {
      setSaved(await saveSettings(draft));
      setSaveState("saved");
    } catch {
      setSaveState("failed");
    }
  }

  return (
    <Shell product="Keyring" nav={["Properties", "Tenants", "Repairs", "Settings"]} current="Settings">
      <form noValidate onSubmit={save} className="max-w-4xl">
        <h1 className="text-xl font-semibold">Notifications</h1>

        <div>
          {/* Each checkbox names its own channel, so these headings are visual only. */}
          <div aria-hidden="true" className={clsx(sectionColumns, "sticky top-0 z-10 -mb-4 bg-canvas pt-2")}>
            <div className={clsx(channelColumns, "border-b border-line text-center text-sm text-muted md:col-start-2")}>
              {channels.map(({ key, label }) => (
                <div key={key} className="py-3 first:col-start-2">
                  {label}
                </div>
              ))}
            </div>
          </div>

          {groups.map((group) => (
            <Section key={group} title={group}>
              <ul role="list">
                {draft.settings
                  .filter((setting) => setting.group === group)
                  .map((setting) => (
                    <SettingRow
                      key={setting.key}
                      setting={setting}
                      onToggle={(channel, on) => toggleChannel(setting.key, channel, on)}
                    />
                  ))}
              </ul>
            </Section>
          ))}
        </div>

        <Section title="Quiet hours">
          <label className="relative flex min-h-12 items-center gap-3 text-sm">
            <Checkbox
              checked={draft.quietHours.enabled}
              onChange={(event) => changeQuietHours({ enabled: event.target.checked })}
            />
            Mute everything except urgent repairs
          </label>
          <div className="flex gap-4 pt-2">
            <TimeField
              ref={fromRef}
              label="From"
              value={draft.quietHours.from}
              disabled={!draft.quietHours.enabled}
              error={showErrors ? errors.from : undefined}
              onChange={(event) => changeQuietHours({ from: event.target.value })}
            />
            <TimeField
              ref={toRef}
              label="Until"
              value={draft.quietHours.to}
              disabled={!draft.quietHours.enabled}
              error={showErrors ? errors.to : undefined}
              onChange={(event) => changeQuietHours({ to: event.target.value })}
            />
          </div>
        </Section>

        <Section title="Sent to">
          <ul role="list" className="grid gap-2 py-3.5 text-[15px] max-md:pt-2">
            <li className="wrap-anywhere">{contact.email}</li>
            <li className="tabular-nums">{contact.mobile}</li>
          </ul>
        </Section>

        <div className="sticky bottom-0 z-10 mt-8 flex items-center justify-end gap-4 border-t border-line bg-canvas py-4 max-sm:-mx-4 max-sm:px-4">
          <p role="status" className="text-sm text-muted">
            {saveState === "saving" && "Saving…"}
            {saveState === "saved" && !dirty && "Saved"}
          </p>
          <Button type="button" onClick={() => setDraft({ settings: notificationSettings.map((setting) => ({ ...setting, channels: { email: false, sms: false, push: false } })), quietHours })}>
            Turn everything off
          </Button>
          <Button type="submit" aria-disabled={saveState === "saving"} aria-busy={saveState === "saving"} className="shrink-0 aria-disabled:opacity-50">
            Save changes
          </Button>
        </div>
      </form>
    </Shell>
  );
}
