import { useEffect, useState } from 'react';
import api from '../services/api';

const ServicesPage = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get('/admin/services').then((res) => setServices(res.data)).catch(() => {});
  }, []);

  return (
    <section>
      <h1>Clinic Services</h1>
      {services.map((service) => (
        <article key={service._id} className="card-line">
          <strong>{service.name}</strong> - ${service.price}
        </article>
      ))}
    </section>
  );
};

export default ServicesPage;
