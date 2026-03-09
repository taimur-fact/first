import { useEffect, useState } from 'react';
import api from '../services/api';

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    api.get('/appointments').then((res) => setAppointments(res.data)).catch(() => {});
  }, []);

  return (
    <section>
      <h1>Appointments</h1>
      {appointments.map((item) => (
        <article key={item._id} className="card-line">
          <strong>{item.pet?.name}</strong> with Dr. {item.doctor?.name} on {item.date} at {item.timeSlot}
          <span className="badge">{item.status}</span>
        </article>
      ))}
    </section>
  );
};

export default AppointmentsPage;
