import React from "react";

const ProfileCard = ({ profile }) => {
  return (
    <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 w-full max-w-3xl mx-auto">
      {/* Image Section */}
      <div className="md:w-1/3 w-full">
        <img
          src={profile.image}
          alt={profile.name}
          className="w-full h-60 object-cover"
        />
      </div>

      {/* Details Section */}
      <div className="p-4  px-8 flex-1">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-gray-800">
            {profile.name}
          </h3>
          <span className="bg-orange-100 text-orange-600 px-2 py-0.5 rounded-md text-xs font-semibold">
            ID: {profile.id}
          </span>
        </div>

        <ul className="mt-2 text-gray-700 text-sm space-y-0.5">
          {profile.birthDate && (
            <li>
              <strong>Birth Date:</strong> {profile.birthDate}
            </li>
          )}
          {profile.height && (
            <li>
              <strong>Height:</strong> {profile.height}
            </li>
          )}
          {profile.education && (
            <li>
              <strong>Education:</strong> {profile.education}
            </li>
          )}
          {profile.occupation && (
            <li>
              <strong>Occupation:</strong> {profile.occupation}
            </li>
          )}
          {profile.city && (
            <li>
              <strong>Res. City:</strong> {profile.city}
            </li>
          )}
          {profile.caste && (
            <li>
              <strong>Caste:</strong> {profile.caste}
            </li>
          )}
        </ul>

        <button className="mt-3 bg-orange-500 text-white text-sm px-4 py-1.5 rounded-md hover:bg-orange-600 transition">
          View Profile
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
