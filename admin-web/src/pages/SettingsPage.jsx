import { useEffect, useState } from 'react';
import api from '../services/api';

const SettingsPage = () => {
  const [settings, setSettings] = useState({ clinicName: '', emergencyPhone: '' });

  useEffect(() => {
    api.get('/admin/settings').then((res) => setSettings(res.data)).catch(() => {});
  }, []);

  const save = async () => {
    await api.patch('/admin/settings', settings);
    alert('Saved');
  };

  return (
    <section>
      <h1>Clinic Settings</h1>
      <label>Clinic Name <input value={settings.clinicName || ''} onChange={(e) => setSettings({ ...settings, clinicName: e.target.value })} /></label>
      <label>Emergency Phone <input value={settings.emergencyPhone || ''} onChange={(e) => setSettings({ ...settings, emergencyPhone: e.target.value })} /></label>
      <button onClick={save}>Save</button>
    </section>
  );
};

export default SettingsPage;
