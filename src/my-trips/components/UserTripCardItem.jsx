import React, { useEffect, useState } from "react";
import { INFO_IMAGE } from "../../utils/constant";
import { GetPlaceDeatils, PHOTO_URL } from "../../service/GlobalApi";
import { Link } from "react-router-dom";

const UserTripCardItem = ({ trip }) => {
  const [photoUrl, setPhotoUrl] = useState();

  useEffect(() => {
    trip && GetPlacePhoto();
  }, [trip]);

  const GetPlacePhoto = async () => {
    const data = {
      textQuery: trip?.userSelection?.location?.label,
    };

    try {
      const resp = await GetPlaceDeatils(data);
      const places = resp?.data?.places;

      if (places?.length > 0 && places[0].photos?.length > 0) {
        const photoName = places[0].photos[5].name;
        const PhotoUrl = PHOTO_URL.replace("{NAME}", photoName);
        setPhotoUrl(PhotoUrl);
      } else {
        console.warn("No photo found for this location.");
      }
    } catch (error) {
      console.error(
        "Failed to get place photo:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <Link to={`/view-trip/${trip?.id}`}>
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:scale-[1.03] transition-all duration-300">
        <img
          className="w-full h-52 object-cover"
          src={photoUrl || INFO_IMAGE}
          alt={trip?.userSelection?.location?.label}
          loading="lazy"
        />
        <div className="p-4 space-y-1">
          <h2 className="text-xl font-semibold text-gray-800 truncate">
            {trip?.userSelection?.location?.label}
          </h2>
          <p className="text-sm text-gray-600">
            {trip?.userSelection?.noOfdays} Day{trip?.userSelection?.noOfdays > 1 ? 's' : ''} Trip
          </p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Budget: {trip?.userSelection?.budget}
            </span>
            <span className="text-xs font-medium text-gray-400">
              Click to view →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default UserTripCardItem;
