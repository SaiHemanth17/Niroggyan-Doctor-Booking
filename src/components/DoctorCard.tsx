import React from 'react';
import { Link } from 'react-router-dom';

// The interface remains the same
interface Doctor {
  id: number;
  name: string;
  specialization: string;
  image: string;
  availabilityStatus: string;
}

const DoctorCard: React.FC<{ doctor: Doctor }> = ({ doctor }) => {
  // Logic to determine the color of the status badge
  const statusColor = doctor.availabilityStatus.includes('Today')
    ? 'bg-green-100 text-green-800'
    : 'bg-yellow-100 text-yellow-800';

  return (
    // --- MAIN CARD CONTAINER & ANIMATION ---
    // `transition-all duration-300`: Smoothly animates all changes over 300ms.
    // `hover:scale-105`: On hover, slightly enlarges the card.
    // `hover:shadow-2xl`: On hover, increases the shadow for a "lifting" effect.
    <div className="bg-white rounded-xl shadow-lg overflow-hidden w-full max-w-sm
                    transition-all duration-300 ease-in-out 
                    hover:scale-105 hover:shadow-2xl">
      
      {/* --- IMAGE SECTION --- */}
      {/* `object-cover` ensures the image fills the space without distortion. */}
      <img 
        className="w-full h-56 object-cover object-center" 
        src={doctor.image} 
        alt={`Profile of ${doctor.name}`} 
      />
      
      {/* --- CONTENT SECTION --- */}
      <div className="p-6">
        
        {/* Availability Status Badge */}
        <p className={`text-xs font-semibold rounded-full px-3 py-1 inline-block ${statusColor}`}>
          {doctor.availabilityStatus}
        </p>

        {/* Doctor Name */}
        <h3 className="text-2xl font-bold text-gray-900 mt-3">{doctor.name}</h3>

        {/* Doctor Specialization */}
        <p className="text-md text-gray-600 mt-1">{doctor.specialization}</p>

        {/* View Profile Button (styled Link) */}
        <Link 
          to={`/doctor/${doctor.id}`} 
          className="mt-6 inline-block bg-cyan-600 text-white font-semibold py-2 px-5 rounded-full
                     hover:bg-cyan-700 transition-colors duration-200"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;
