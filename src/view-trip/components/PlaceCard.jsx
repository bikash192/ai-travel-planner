import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { INFO_IMAGE } from "../../utils/constant"; // Assuming a default image if place.placeImageUrl is missing
import { GetPlaceDeatils, PHOTO_URL } from "../../service/GlobalApi";

const PlaceCard = ({ place }) => {
    const [photUrl, setPhotoUrl] = useState();
        useEffect(() => {
          place && GetPlacePhoto();
        }, [place]);
        const GetPlacePhoto = async () => {
          const data = {
            textQuery: place?.placeName,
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
    <Link
      to={
        "https://www.google.com/maps/search/?api=1&query=" +
        place.placeName +
        "," +
        place.placeDetails
      }
      target="_blank"
      className="block"
    >
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        <img
          src={photUrl||INFO_IMAGE}
          alt={place.placeName}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h3 className="font-bold text-lg text-gray-800 mb-1">
            {place.placeName}
          </h3>
          <p className="text-sm text-gray-600 mb-2">{place.placeDetails}</p>
          <div className="flex justify-between items-center text-sm text-gray-700">
            {place.ticketPricing && (
              <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                {place.ticketPricing}
              </span>
            )}
            {place.timeToTravel && (
              <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                {place.timeToTravel}
              </span>
            )}
          </div>
          {place.bestTimeToVisit && (
            <p className="text-xs text-gray-500 mt-2">
              Best time: {place.bestTimeToVisit}
            </p>
          )}
          {place.timeSlot&&(
            <p className="text-xs text-red-500 mt-2">
              Time :{place.timeSlot}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default PlaceCard;
