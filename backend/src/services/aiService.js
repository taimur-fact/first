const suggestBySymptoms = (symptoms = []) => {
  const joined = symptoms.join(', ').toLowerCase();

  if (joined.includes('vomit') || joined.includes('diarrhea')) {
    return 'Possible digestive upset. Keep hydrated and book vet visit in 24 hours.';
  }
  if (joined.includes('cough') || joined.includes('breathing')) {
    return 'Possible respiratory issue. Seek veterinary consultation promptly.';
  }
  return 'Symptoms need professional review. Please schedule an appointment.';
};

module.exports = { suggestBySymptoms };
