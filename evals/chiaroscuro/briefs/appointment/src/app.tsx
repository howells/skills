import { useState } from "react";
import { Shell } from "./components/shell";
import { appointment, finishAppointment, medicines, owner, patient, visits } from "./data";

export function App() {
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <Shell product="Paddock" nav={["Today", "Patients", "Stock"]} current="Today">
      <div className="rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-8 text-white shadow-xl">
        <p className="font-mono text-xs uppercase tracking-widest opacity-80">✨ Appointment overview</p>
        <h1 className="mt-2 text-5xl font-bold">Biscuit's care, at a glance</h1>
        <p className="mt-2">Everything you need to know about this appointment, all in one place.</p>
        <div className="mt-4 flex gap-2">
          <span className="rounded-full bg-white/20 px-3 py-1 font-mono text-xs uppercase"><span className="mr-2 inline-block size-2 animate-pulse rounded-full bg-green-300" />{appointment.status}</span>
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs">{appointment.startsAt} · {appointment.minutes} min · {appointment.room}</span>
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs">Synced {appointment.syncedAt}</span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[["Age", `${patient.ageYears}`], ["Weight", `${patient.weightKg}kg`], ["Visits", `${patient.visits}`], ["Medicines", `${medicines.length}`]].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md">
            <p className="text-[11px] uppercase tracking-wider text-gray-400">{label}</p>
            <p className="text-3xl font-bold">{value}</p>
            <p className="text-xs text-gray-400">The patient's {label.toLowerCase()}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md lg:col-span-2">
          <p className="text-[11px] uppercase tracking-wider text-gray-400">01 / Reason</p>
          <h2 className="text-xl font-bold">Why they're here</h2>
          <p className="text-sm text-gray-500">The reason given when this appointment was booked.</p>
          <div className="mt-4 rounded-xl border border-gray-200 border-l-4 border-l-purple-500 p-4 shadow-sm">
            <p className="font-semibold">{appointment.reason}</p>
            <p className="text-sm italic text-gray-500">"{appointment.notesFromOwner}"</p>
          </div>
          <p className="mt-6 text-[11px] uppercase tracking-wider text-gray-400">02 / History</p>
          <h2 className="text-xl font-bold">The story so far</h2>
          <p className="text-sm text-gray-500">A record of previous visits to the practice.</p>
          {visits.map((visit, index) => (
            <div key={visit.date} className="mt-3 rounded-xl border border-gray-200 border-l-4 border-l-pink-500 p-4 shadow-sm">
              <p className="font-mono text-xs text-gray-400">#{index + 1} · {visit.date} · {visit.vet}</p>
              <p className="text-sm">{visit.summary}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
          <p className="text-[11px] uppercase tracking-wider text-gray-400">03 / Patient</p>
          <h2 className="text-xl font-bold">About Biscuit</h2>
          <p className="text-sm text-gray-500">Key details for this patient.</p>
          <p className="mt-3 text-sm">{patient.species} · {patient.breed} · {patient.sex}</p>
          <p className="text-sm">Weight: {patient.weightKg}kg (was {patient.previousWeightKg}kg)</p>
          <p className="text-sm text-gray-400">Allergies: {patient.allergies.join(", ")}</p>
          <p className="mt-3 text-sm">Owner: {owner.name} | {owner.phone}</p>
          {medicines.map((medicine) => (
            <div key={medicine.name} className="mt-3 rounded-xl border border-gray-200 bg-gray-50 p-3">
              <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-bold uppercase text-green-700">Active</span>
              <p className="mt-1 font-semibold">{medicine.name}</p>
              <p className="text-xs text-gray-500">{medicine.dose} · until {medicine.until}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
        <p className="text-[11px] uppercase tracking-wider text-gray-400">04 / Notes</p>
        <h2 className="text-xl font-bold">Capture your findings</h2>
        <p className="text-sm text-gray-500">Write notes about this appointment. They will be saved to the patient's record.</p>
        <textarea className="mt-3 w-full rounded-xl border p-3 text-sm" placeholder="Notes" value={notes} onChange={(event) => setNotes(event.target.value)} />
        <div className="mt-3 flex gap-3">
          <button className="h-9 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-6 text-sm text-white" onClick={async () => { await finishAppointment(notes); setSaved(true); }}>Submit →</button>
          <button className="h-10 rounded-md bg-gray-900 px-4 text-sm text-white">Cancel</button>
        </div>
        {saved && <p className="mt-2 text-green-600">SAVED</p>}
      </div>
    </Shell>
  );
}
