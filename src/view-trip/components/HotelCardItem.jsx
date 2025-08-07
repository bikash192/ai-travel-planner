import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { INFO_IMAGE } from '../../utils/constant'
import { GetPlaceDeatils, PHOTO_URL } from '../../service/GlobalApi';

const HotelCardItem = ({hotel,index}) => {
    const [photUrl, setPhotoUrl] = useState();
      useEffect(() => {
        hotel && GetPlacePhoto();
      }, [hotel]);
      const GetPlacePhoto = async () => {
        const data = {
          textQuery: hotel?.hotelName,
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
    <div>
<Link
  to={
    'https://www.google.com/maps/search/?api=1&query=' +
    hotel.hotelName +
    ',' +
    hotel?.hotelAddress
  }
  key={index}
  target="_blank"
>
  <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all cursor-pointer overflow-hidden border border-gray-200">
    <img
      src={photUrl || INFO_IMAGE}
      alt={hotel?.hotelName}
      className="w-full h-48 object-cover rounded-t-2xl"
    />
    <div className="p-4 flex flex-col gap-2">
      <h2 className="font-bold text-lg text-gray-800 truncate">{hotel?.hotelName}</h2>
      <h2 className="text-xs text-gray-500 truncate">{hotel?.hotelAddress}</h2>
      <div className="flex items-center justify-between mt-2">
        <span className="text-sm font-semibold text-[#f56551] bg-[#fff5f2] px-3 py-1 rounded-full">
          {hotel?.price}
        </span>
        <span className="text-xs font-medium text-yellow-500 flex items-center gap-1">
          ⭐ {hotel?.rating}
        </span>
      </div>
    </div>
  </div>
</Link>

    </div>
  )
}

export default HotelCardItem


