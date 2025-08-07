import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import InfoSection from '../components/InfoSection';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../service/firebaseConfig';
import { toast } from 'react-toastify';
import Hotels from '../components/Hotels';
import PlacesToVisit from '../components/PlacesToVisit';
import Footer from '../components/Footer';

const ViewTrip = () => {
    const{tripId}=useParams();
    // console.log(tripId);
    useEffect(()=>{
        tripId&&GetTripData();
    },[tripId])

    const[tripData,setTripData]=useState([])
    // Used to get trip information form database
    const GetTripData=async()=>{ 
        const docRef=doc(db,"AITrips",tripId);
        const docSnap=await getDoc(docRef);
        if(docSnap.exists()){
            console.log("Document data:",docSnap.data());
            setTripData(docSnap.data());
    }
    else{
        console.log("No such document!");
        toast("No trip found!");
    }
}
  return (
    <div className='p-10 md:px-20 lg:px-44 xl:px-64 mt-10'>
        {/* Information Section */}
        <InfoSection trip={tripData}/>
        {/* Recomended Hotels */}
        <Hotels trip={tripData}/>
        {/* Daily Plan */}
        <PlacesToVisit trip={tripData}/>
        {/*  Footer*/}
        <Footer trip={tripData}/>

    </div>
  )
}

export default ViewTrip;