import { collection, getDocs, query, where } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Correct hook
import { db } from "../service/firebaseConfig";
import UserTripCardItem from "./components/UserTripCardItem";

const Mytrips = () => {
  const navigate = useNavigate(); // Correct hook name
  const [userTrips, setUserTrips] = useState([]);

  useEffect(() => {
    GetUsertrips();
  }, []);

  // Used to get all user trips
  const GetUsertrips = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      navigate("/"); // Redirect to home if no user
      return;
    }
     // Clear current trips before fetching
    const q = query(
      collection(db, "AITrips"),
      where("userEmail", "==", user.email)
      
    );
    const querySnapshot = await getDocs(q);
    setUserTrips([]);
    querySnapshot.forEach((doc) => {
      console.log(doc.id, " => ", doc.data());
      setUserTrips((prev) => [...prev, doc.data()]);
    });
  };

  return (
   <div className="px-4 sm:px-8 md:px-20 lg:px-32 xl:px-40 mt-12">
  <h2 className="font-bold text-3xl text-gray-800 mb-6">My Trips</h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    {userTrips?.length > 0
      ? userTrips.map((trip, index) => (
          <UserTripCardItem trip={trip} key={index} />
        ))
      : Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-[260px] w-full bg-slate-200 animate-pulse rounded-2xl"
          />
        ))}
  </div>
</div>

  );
};

export default Mytrips;
