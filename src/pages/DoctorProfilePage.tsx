import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import doctorsData from '../data/doctors.json'; // Or fetch from API

// --- FORM WITH VALIDATION ---
const BookingForm: React.FC<{ onSubmit: () => void }> = ({ onSubmit }) => {
  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents page reload
    // The browser's built-in validation handles the checks before this runs
    console.log(`Booking for ${patientName} (${patientEmail})`);
    onSubmit(); // Call parent function to show confirmation
  };

  return (
    // We add a 'mt-6' (margin-top) and a border for better spacing and visuals.
    <form onSubmit={handleSubmit} className="mt-6 p-4 border rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">Book Appointment</h3>
      <div className="space-y-4">
        <div>
          <label htmlFor="patientName" className="block text-sm font-medium text-gray-700">Patient Name</label>
          <input
            id="patientName"
            type="text"
            placeholder="John Doe"
            value={patientName}
            onChange={e => setPatientName(e.target.value)}
            // --- VALIDATION ATTRIBUTES ---
            required       // Makes this field mandatory
            minLength={3}    // Requires at least 3 characters
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label htmlFor="patientEmail" className="block text-sm font-medium text-gray-700">Patient Email</label>
          <input
            id="patientEmail"
            type="email"     // --- VALIDATION: Ensures it's a valid email format
            placeholder="john.doe@example.com"
            value={patientEmail}
            onChange={e => setPatientEmail(e.target.value)}
            required       // --- VALIDATION: Makes this field mandatory
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        {/* You would add a styled date/time selector here */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Confirm Booking
        </button>
      </div>
    </form>
  );
};

const DoctorProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const doctor = doctorsData.find(d => d.id === parseInt(id!));

  const [showBookingForm, setShowBookingForm] = useState(false);
  const [isBookingConfirmed, setIsBookingConfirmed] = useState(false);

  if (!doctor) {
    return <div className="text-center text-red-500 mt-10">Doctor not found!</div>;
  }

  const handleBookingSubmit = () => {
    setShowBookingForm(false);
    setIsBookingConfirmed(true);
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="text-center">
        <img src={doctor.image} alt={doctor.name} className="w-40 h-40 rounded-full mx-auto shadow-lg" />
        <h1 className="text-3xl font-bold mt-4">{doctor.name}</h1>
        <h2 className="text-xl text-gray-600">{doctor.specialization}</h2>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold">Available Slots:</h3>
        <ul className="list-disc list-inside mt-2 text-gray-700">
          {doctor.availabilitySlots.map(slot => (
            <li key={`${slot.date}-${slot.time}`}>{slot.date} at {slot.time}</li>
          ))}
        </ul>
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={() => {
            setShowBookingForm(true);
            setIsBookingConfirmed(false); // Reset confirmation if booking again
          }}
          className="bg-green-500 text-white py-2 px-6 rounded-lg hover:bg-green-600 transition-colors"
        >
          Book Appointment
        </button>
      </div>

      {showBookingForm && <BookingForm onSubmit={handleBookingSubmit} />}

      {isBookingConfirmed && (
        <div className="mt-6 p-4 bg-green-100 border-l-4 border-green-500 text-green-700">
          <h4 className="font-bold">Appointment Confirmed!</h4>
          <p>A confirmation notice has been logged to the console.</p>
        </div>
      )}
    </div>
  );
};

export default DoctorProfilePage;
