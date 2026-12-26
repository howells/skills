import { Dialog } from "@base-ui/react/dialog";
import { clsx } from "clsx";
import { ChevronRight, X } from "lucide-react";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { Button } from "./components/button";
import { Shell } from "./components/shell";
import { loans, today, type Loan } from "./data";

const dueSoonDays = 30;

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });
const relativeDays = new Intl.RelativeTimeFormat("en-GB", { numeric: "auto" });
const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });

const isUpcoming = (loan: Loan) => loan.status === "requested" || loan.status === "approved";
const isOut = (loan: Loan) => loan.status === "on_loan" || loan.status === "overdue";

const upcomingStatus = (loan: Loan) => (loan.status === "requested" ? "Requested" : "Approved");

const groups = [
  {
    title: "Due back",
    date: (loan: Loan) => loan.dueBackOn,
    loans: loans.filter(isOut).sort((a, b) => a.dueBackOn.localeCompare(b.dueBackOn)),
  },
  {
    title: "Going out",
    date: (loan: Loan) => loan.startsOn,
    loans: loans.filter(isUpcoming).sort((a, b) => a.startsOn.localeCompare(b.startsOn)),
  },
  {
    title: "Returned",
    date: (loan: Loan) => loan.returnedOn ?? loan.dueBackOn,
    loans: loans
      .filter((loan) => loan.status === "returned")
      .sort((a, b) => (b.returnedOn ?? b.dueBackOn).localeCompare(a.returnedOn ?? a.dueBackOn)),
  },
];

const totals = [
  { label: "Total loans", value: loans.length },
  { label: "Borrowers", value: new Set(loans.map((loan) => loan.borrower)).size },
  { label: "Cities", value: new Set(loans.map((loan) => loan.city)).size },
  { label: "Returned", value: loans.filter((loan) => loan.status === "returned").length },
];

function returnNote(loan: Loan) {
  if (!isOut(loan)) return null;
  const days = Math.round((Date.parse(loan.dueBackOn) - Date.parse(today)) / 86_400_000);
  if (days < 0) return { text: `${-days} ${days === -1 ? "day" : "days"} overdue`, late: true };
  if (days > dueSoonDays) return null;
  const text = relativeDays.format(days, "day");
  return { text: text.charAt(0).toUpperCase() + text.slice(1), late: false };
}

function ReturnNote({ loan }: { loan: Loan }) {
  const note = returnNote(loan);
  return note && !note.late && <p className="text-ink">{note.text}</p>;
}

function ShortDate({ value }: { value: string }) {
  return (
    <time dateTime={value} className="whitespace-nowrap tabular-nums">
      {dateFormat.format(new Date(value))}
    </time>
  );
}

const rowId = (loan: Loan) => `loan-${loan.id}`;

function loanFromUrl() {
  const id = new URLSearchParams(window.location.search).get("loan");
  return loans.find((loan) => loan.id === id) ?? null;
}

function useOpenLoan() {
  const [loan, setLoan] = useState(loanFromUrl);

  useEffect(() => {
    const sync = () => setLoan(loanFromUrl());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  return {
    loan,
    open(next: Loan) {
      window.history.pushState(null, "", `?loan=${next.id}`);
      setLoan(next);
    },
    close() {
      window.history.replaceState(null, "", window.location.pathname);
      setLoan(null);
    },
  };
}

function LoanRow({ loan, date, onOpen }: { loan: Loan; date: string; onOpen: (loan: Loan) => void }) {
  function handleClick(event: MouseEvent) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onOpen(loan);
  }

  return (
    <li className="border-t border-line">
      <a
        id={rowId(loan)}
        href={`?loan=${loan.id}`}
        onClick={handleClick}
        className="-mx-3 grid grid-cols-[minmax(0,1fr)_1rem] items-center gap-x-4 rounded-lg px-3 py-4 text-sm/6 outline-none hover:bg-ink/4 active:bg-ink/6"
      >
        <div className="grid gap-y-1 sm:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1fr)] sm:gap-x-6">
          <div className="flex flex-wrap gap-x-3 sm:block">
            <p className={clsx(returnNote(loan)?.late && "text-danger")}>
              <ShortDate value={date} />
            </p>
            <ReturnNote loan={loan} />
            {isUpcoming(loan) && <p className="text-muted">{upcomingStatus(loan)}</p>}
          </div>
          <div className="flex flex-wrap items-baseline gap-x-3 sm:block">
            <p className="text-base/6 font-medium">{loan.object}</p>
            <p className="text-faint tabular-nums">{loan.accessionNumber}</p>
          </div>
          <div className="max-sm:hidden">
            <p>{loan.borrower}</p>
            <p className="text-faint">{loan.city}</p>
          </div>
        </div>
        <ChevronRight aria-hidden="true" className="-me-1 size-4 justify-self-end text-muted" absoluteStrokeWidth strokeWidth={1.5} />
      </a>
    </li>
  );
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-x-4">
      <dt className="text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function LoanDetails({ loan }: { loan: Loan }) {
  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Dialog.Title className="text-2xl font-semibold text-balance">{loan.object}</Dialog.Title>
          <p className="mt-1 text-sm/6 text-muted tabular-nums">{loan.accessionNumber}</p>
        </div>
        <Dialog.Close
          render={<Button variant="secondary" className="shrink-0" />}
        >
          <X className="size-4" />
        </Dialog.Close>
      </div>

      <div className="mt-8 grid gap-8 text-sm/6">
        <dl className="grid gap-3">
          {isUpcoming(loan) && <Detail label="Status">{upcomingStatus(loan)}</Detail>}
          <Detail label={isUpcoming(loan) ? "Going out" : "Went out"}>
            <ShortDate value={loan.startsOn} />
          </Detail>
          <Detail label="Due back">
            <ShortDate value={loan.dueBackOn} />
            <ReturnNote loan={loan} />
          </Detail>
          {loan.returnedOn && (
            <Detail label="Returned">
              <ShortDate value={loan.returnedOn} />
            </Detail>
          )}
        </dl>

        <dl className="grid gap-3">
          <Detail label="Borrower">
            <p>{loan.borrower}</p>
            <p>{loan.city}</p>
          </Detail>
          <Detail label="Contact">
            <p>{loan.contact.name}</p>
            <a
              href={`mailto:${loan.contact.email}`}
              className="relative inline-block rounded-sm text-brand underline underline-offset-4 wrap-anywhere after:absolute after:inset-x-0 after:-inset-y-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {loan.contact.email}
            </a>
          </Detail>
        </dl>

        <dl className="grid gap-3">
          <Detail label="Condition out">{loan.conditionOut}</Detail>
          <Detail label="Insured for">
            <span className="tabular-nums">{gbp.format(loan.insuredForGbp)}</span>
          </Detail>
          <Detail label="Courier">{loan.courier ?? "None"}</Detail>
        </dl>
      </div>
    </>
  );
}

function LoanSheet({ loan, onClose }: { loan: Loan | null; onClose: () => void }) {
  // Keeps the details in place while the sheet slides away.
  const [shown, setShown] = useState(loan);
  if (loan && loan !== shown) setShown(loan);

  return (
    <Dialog.Root open={loan !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 bg-ink/30 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup
          finalFocus={() => (shown ? document.getElementById(rowId(shown)) : null)}
          className={clsx(
            "fixed inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto overscroll-contain rounded-t-2xl bg-surface px-4 pt-6 pb-10 outline-none",
            "sm:inset-y-0 sm:start-auto sm:end-0 sm:max-h-none sm:w-112 sm:rounded-none sm:px-8 sm:py-8",
            "transition-[translate,opacity] duration-300 ease-drawer data-ending-style:duration-200",
            "motion-safe:data-ending-style:translate-y-full motion-safe:data-starting-style:translate-y-full",
            "motion-safe:sm:data-ending-style:translate-x-full motion-safe:sm:data-ending-style:translate-y-0 motion-safe:sm:data-starting-style:translate-x-full motion-safe:sm:data-starting-style:translate-y-0",
            "motion-reduce:data-ending-style:opacity-0 motion-reduce:data-starting-style:opacity-0",
          )}
        >
          {shown && <LoanDetails loan={shown} />}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function App() {
  const { loan, open, close } = useOpenLoan();

  return (
    <Shell product="Vitrine" nav={["Collection", "Loans", "Exhibitions"]} current="Loans">
      <h1 className="text-2xl font-semibold">Loans</h1>
      <p className="mt-1 text-sm text-muted">Manage and track every loan in one place.</p>
      <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {totals.map(({ label, value }) => (
          <div key={label} className="rounded-lg bg-surface p-4 ring-1 ring-line">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 grid gap-4">
        {groups
          .filter((group) => group.loans.length > 0)
          .map((group) => (
            <section key={group.title} aria-label={group.title}>
              <h2 className="pb-8 text-xs font-semibold tracking-wider text-muted uppercase">{group.title}</h2>
              <ul role="list" className="border-b border-line">
                {group.loans.map((item) => (
                  <LoanRow key={item.id} loan={item} date={group.date(item)} onOpen={open} />
                ))}
              </ul>
            </section>
          ))}
      </div>
      <LoanSheet loan={loan} onClose={close} />
    </Shell>
  );
}
