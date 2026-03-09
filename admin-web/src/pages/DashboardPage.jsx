import { useEffect, useState } from 'react';
import api from '../services/api';

const DashboardPage = () => {
  const [analytics, setAnalytics] = useState({ users: 0, appointments: 0, doctors: 0 });

  useEffect(() => {
    api.get('/admin/analytics').then((res) => setAnalytics(res.data)).catch(() => {});
  }, []);

  return (
    <section>
      <h1>Analytics Dashboard</h1>
      <div className="cards">
        <article><h3>Total Users</h3><p>{analytics.users}</p></article>
        <article><h3>Total Appointments</h3><p>{analytics.appointments}</p></article>
        <article><h3>Total Doctors</h3><p>{analytics.doctors}</p></article>
      </div>
    </section>
  );
};

export default DashboardPage;
