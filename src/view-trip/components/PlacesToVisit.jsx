import React from 'react';
import PlaceCard from './PlaceCard'; // adjust the import path if needed

const PlacesToVisit = ({ trip }) => {
  const itinerary = trip?.tripData?.itinerary;

  if (!itinerary) return <p>No itinerary found</p>;

  // Sort day keys numerically
  const dayKeys = Object.keys(itinerary).sort((a, b) => {
    const numA = parseInt(a.replace('day', ''), 10);
    const numB = parseInt(b.replace('day', ''), 10);
    return numA - numB;
  });

  return (
    <div>
      <h2 className="font-bold text-2xl mt-10">Places To Visit:</h2>
      {dayKeys.map((day) => {
        const places = itinerary[day];

        return (
          <div key={day} className="mt-6">
            <h3 className="text-xl font-semibold mb-4 capitalize">{day}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {places.map((place, idx) => (
                <PlaceCard
                  key={idx}
                  place={{
                    placeName: place.placeName,
                    placeDetails: place.placeDetails,
                    placeImageUrl: place.imageURL, // matches your PlaceCard expectations
                    ticketPricing: place.ticketPricing,
                    timeToTravel: place.travelTime,
                    bestTimeToVisit: place.bestVisitTime,
                    timeSlot:place.timeSlot
                  }}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PlacesToVisit;
