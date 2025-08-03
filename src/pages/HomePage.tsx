import React, { useState, useEffect } from 'react';
import DoctorCard from '../components/DoctorCard';
// Keep this if you are using the mock JSON file
import doctorsData from '../data/doctors.json'; 

// Define the type for the doctor object, assuming it's in a types file or defined here
interface Doctor {
  id: number;
  name: string;
  specialization: string;
  image: string;
  availabilityStatus: string;
}

const HomePage: React.FC = () => {
  // If using the API, the initial state should be an empty array:
  // const [doctors, setDoctors] = useState<Doctor[]>([]); 
  const [doctors, setDoctors] = useState(doctorsData);
  const [searchTerm, setSearchTerm] = useState('');
    // If fetching from an API, you can use useEffect to fetch data
  useEffect(() => {
    fetch('http://localhost:3001/api/doctors')
      .then(response => response.json())
      .then(data => setDoctors(data)) 
      .catch(error => console.error("Failed to fetch doctors:", error));
  }, []);


  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto p-4">
      {/* --- MODIFIED TEXT --- */}
      {/* We've changed text to white and added a drop-shadow for depth. */}
      <h1 className="text-5xl font-extrabold text-center mb-2 text-white drop-shadow-lg">
        Find Your Doctor
      </h1>
      {/* This text is now a light gray for a softer look. */}
      <p className="text-center text-gray-200 mb-8 text-lg">
        Your health, our priority.
      </p>
      
      {/* ... (The rest of the component remains the same) ... */}
      <div className="mb-8 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Search by name or specialization..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-300"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 place-items-center">
        {filteredDoctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;




