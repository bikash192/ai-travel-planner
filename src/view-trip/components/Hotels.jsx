import React from "react";
import { INFO_IMAGE } from "../../utils/constant";
import { Link } from "react-router-dom";
import HotelCardItem from "./HotelCardItem";

const Hotels = ({ trip }) => {
  return (
    <div>
      <h2 className="font-bold text-2xl mt-10">Hotel Recommendations</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 mt-5">
        {trip?.tripData?.hotels?.map((hotel, index) => (
          <div key={index}>
            <HotelCardItem hotel={hotel} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hotels;  