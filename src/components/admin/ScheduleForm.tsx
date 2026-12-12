import { scheduleAppointment, setAppointmentStatus } from '@/app/admin/actions'

export function ScheduleForm({ appointmentId, patientId }: { appointmentId: string; patientId: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <form action={scheduleAppointment} className="flex items-center gap-2">
        <input type="hidden" name="appointment_id" value={appointmentId} />
        <input type="hidden" name="patient_id" value={patientId} />
        <input type="datetime-local" name="scheduled_at" required className="input py-1.5" />
        <button className="btn-primary px-3 py-1.5">Confirmar</button>
      </form>
      <form action={setAppointmentStatus}>
        <input type="hidden" name="appointment_id" value={appointmentId} />
        <input type="hidden" name="status" value="cancelada" />
        <button className="btn-ghost px-3 py-1.5 text-red-700">Recusar</button>
      </form>
    </div>
  )
}

export function StatusButtons({ appointmentId }: { appointmentId: string }) {
  return (
    <div className="flex gap-2">
      {(
        [
          ['realizada', 'Realizada'],
          ['cancelada', 'Cancelar'],
        ] as const
      ).map(([s, l]) => (
        <form key={s} action={setAppointmentStatus}>
          <input type="hidden" name="appointment_id" value={appointmentId} />
          <input type="hidden" name="status" value={s} />
          <button className={`btn-ghost px-3 py-1 text-xs ${s === 'cancelada' ? 'text-red-700' : ''}`}>{l}</button>
        </form>
      ))}
    </div>
  )
}
