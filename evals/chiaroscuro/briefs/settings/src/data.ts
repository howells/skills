export type Channel = "email" | "sms" | "push";

export type NotificationSetting = {
  key: string;
  label: string;
  description: string;
  group: "Repairs" | "Rent" | "Compliance" | "Tenancies";
  channels: Record<Channel, boolean>;
  /** Users can't switch these off. */
  locked?: boolean;
  lastSentAt: string | null;
  sentLast30Days: number;
};

export const notificationSettings: NotificationSetting[] = [
  { key: "repair.created", label: "New repair", description: "Sent when a tenant reports a new repair through the tenant portal.", group: "Repairs", channels: { email: true, sms: false, push: true }, lastSentAt: "2026-12-14T09:12:00Z", sentLast30Days: 23 },
  { key: "repair.urgent", label: "Urgent repair", description: "Sent when a tenant marks a repair as urgent, such as no heating or a leak. Ignores quiet hours.", group: "Repairs", channels: { email: true, sms: true, push: true }, lastSentAt: "2026-12-12T22:40:00Z", sentLast30Days: 4 },
  { key: "repair.quote_received", label: "Contractor quote", description: "Sent when a contractor submits a quote that needs your approval.", group: "Repairs", channels: { email: true, sms: false, push: false }, lastSentAt: "2026-12-11T15:03:00Z", sentLast30Days: 9 },
  { key: "rent.overdue", label: "Overdue rent", description: "Sent when a rent payment has not arrived three days after its due date.", group: "Rent", channels: { email: true, sms: false, push: true }, lastSentAt: "2026-12-04T08:00:00Z", sentLast30Days: 6 },
  { key: "rent.received", label: "Rent received", description: "Sent each time a rent payment is matched to a tenancy.", group: "Rent", channels: { email: false, sms: false, push: false }, lastSentAt: null, sentLast30Days: 0 },
  { key: "compliance.gas_safety", label: "Gas safety certificate due", description: "Sent 30 days before a gas safety certificate runs out. Landlords have a legal duty to renew it, so email can't be turned off.", group: "Compliance", channels: { email: true, sms: false, push: false }, locked: true, lastSentAt: "2026-12-01T08:00:00Z", sentLast30Days: 2 },
  { key: "compliance.epc", label: "Energy certificate due", description: "Sent 60 days before an energy performance certificate runs out.", group: "Compliance", channels: { email: true, sms: false, push: false }, lastSentAt: "2026-11-20T08:00:00Z", sentLast30Days: 1 },
  { key: "tenancy.ending", label: "Tenancy ending", description: "Sent 90 days before a fixed-term tenancy ends.", group: "Tenancies", channels: { email: true, sms: false, push: false }, lastSentAt: "2026-12-09T08:00:00Z", sentLast30Days: 3 },
];

export const quietHours = { enabled: true, from: "20:00", to: "07:30" };

export const contact = { email: "priya@northgatelettings.co.uk", mobile: "+44 7700 900142" };

export async function saveSettings(next: { settings: NotificationSetting[]; quietHours: typeof quietHours }) {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return next;
}
