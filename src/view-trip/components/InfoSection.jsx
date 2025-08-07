import React, { useEffect, useState } from "react";
import { INFO_IMAGE } from "../../utils/constant";
import { HiLocationMarker } from "react-icons/hi";
import { FaUserFriends, FaMoneyBillWave } from "react-icons/fa";
import { BiCalendar } from "react-icons/bi";
import { GetPlaceDeatils, PHOTO_URL } from "../../service/GlobalApi";
// VITE_GOOGLE_PLACE_API_KEY;
const InfoSection = ({ trip }) => {
  const { location, noOfdays, traveler, budget } = trip?.userSelection || {};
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
        const photoName = places[0].photos[1].name;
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
    <div className="flex flex-col items-center py-10 px-4 bg-gradient-to-br from-white to-blue-50 shadow-inner">
      <img
        src={photoUrl} 
        alt="Trip Cover"
        className="w-full max-w-[600px] h-[300px] md:h-[350px] rounded-xl shadow-2xl hover:scale-105 transition-transform duration-500"

      />

      <div className="mt-6 bg-white px-6 py-4 rounded-xl shadow-lg text-center w-full max-w-xl">
        <h2 className="text-3xl font-extrabold text-gray-800 flex justify-center items-center gap-2">
          <HiLocationMarker className="text-blue-600 text-3xl" />
          {location?.label}
        </h2>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-6 text-gray-700 text-lg font-medium">
          <div className="flex items-center justify-center gap-2">
            <BiCalendar className="text-pink-500 text-2xl" />
            <span>{noOfdays} Days</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <FaUserFriends className="text-green-500 text-2xl" />
            <span>{traveler}</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <FaMoneyBillWave className="text-yellow-500 text-2xl" />
            <span>{budget}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoSection;
