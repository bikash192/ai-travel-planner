import React, { useEffect, useState } from "react";
import GooglePlacesAutocomplete from "react-google-places-autocomplete";
import {
  AI_PROMPT,
  SelectBudgetOptions,
  SelectTravelList,
} from "../utils/options";
import { toast } from "react-toastify";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { FcGoogle } from "react-icons/fc";
import { useGoogleLogin } from "@react-oauth/google";
import { setDoc, doc } from "firebase/firestore";
import { db } from "../service/firebaseConfig";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateTrip = () => {
  const [place, setPlace] = useState();
  const [formData, setFormData] = useState([]);
  const [loading, setLoading] = useState(false); 
  const [openDialog, setOpenDialog] = useState(false);
  const navigate = useNavigate();
  const handleInputChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  useEffect(() => {
    console.log(formData);
  }, [formData]);
  const login = useGoogleLogin({
    onSuccess: (codeResp) => GetUserProfile(codeResp),

    onError: (error) => console.log(error),
  });

  const GetUserProfile = (tokenInfo) => {
    axios
      .get(
        `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo.access_token}`,
        {
          headers: {
            Authorization: `Bearer ${tokenInfo?.access_token}`,
            Accept: "Application/json",
          },
        }
      )
      .then((res) => {
        console.log(res);
        localStorage.setItem("user", JSON.stringify(res.data));
        setOpenDialog(false);
        onGenerateTrip();
      });
  };

  // const onGenerateTrip = async () => {

  //   const user = localStorage.getItem("user");
  //   if (!user) {
  //     setOpenDialog(true);
  //     return;
  //   }

  //   if (
  //     (formData?.noOfdays > 5 && !formData?.location) ||
  //     !formData?.budget ||
  //     !formData?.traveler
  //   ) {
  //     toast("Please fill all the details");
  //     return;
  //   }

  //   setLoading(true); // Show loading message

  //   const FINAL_PROMPT = AI_PROMPT.replace(
  //     "{location}",
  //     formData?.location?.label
  //   )
  //     .replace("{totalDays}", formData?.noOfdays)
  //     .replace("{traveler}", formData?.traveler)
  //     .replace("{budget}", formData?.budget);

  //   try {
  //     const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
  //     // const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });
  //     const model = genAI.getGenerativeModel({
  //       model: "gemini-2.5-pro",
  //       generationConfig: {
  //         responseMimeType: "application/json",
  //       },
  //     });
  //     const chat = model.startChat();
  //     const result = await chat.sendMessage(FINAL_PROMPT);

  //     const response = await result.response.text();
  //     await SaveTrip(response); // Pass tripData here
  //     console.log("Generated Itinerary:", response);
  //     toast.success("Trip generated successfully!");
  //   } catch (error) {
  //     console.error("Gemini Error:", error);
  //     toast.error("Failed to generate trip. Please try again.");
  //   } finally {
  //     setLoading(false); // Hide loading
  //   }
  // };
  // ...existing code...
const onGenerateTrip = async () => {
  const user = localStorage.getItem("user");
  if (!user) {
    setOpenDialog(true);
    return;
  }

  if (
    (formData?.noOfdays > 5 && !formData?.location) ||
    !formData?.budget ||
    !formData?.traveler
  ) {
    toast("Please fill all the details");
    return;
  }

  setLoading(true);

  const FINAL_PROMPT = AI_PROMPT.replace(
    "{location}",
    formData?.location?.label
  )
    .replace("{totalDays}", formData?.noOfdays)
    .replace("{traveler}", formData?.traveler)
    .replace("{budget}", formData?.budget);

  try {
    const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-pro",
      generationConfig: {
        responseMimeType: "application/json",
      },
    });
    const chat = model.startChat();
    const result = await chat.sendMessage(FINAL_PROMPT);

    let responseText = await result.response.text();
    let parsedTrip;

    // Try parsing directly
    try {
      parsedTrip = JSON.parse(responseText);
    } catch (err) {
      // Try to extract JSON from code block if present
      const match = responseText.match(/```json([\s\S]*?)```/);
      if (match) {
        try {
          parsedTrip = JSON.parse(match[1].trim());
        } catch (e) {
          throw new Error("AI response is not valid JSON.");
        }
      } else {
        throw new Error("AI response is not valid JSON.");
      }
    }

    await SaveTrip(JSON.stringify(parsedTrip));
    console.log("Generated Itinerary:", parsedTrip);
    toast.success("Trip generated successfully!");
  } catch (error) {
    console.error("Gemini Error:", error);
    toast.error("Failed to generate trip. Please try again.");
  } finally {
    setLoading(false);
  }
};

  const SaveTrip = async (TripData) => {
    const user = JSON.parse(localStorage.getItem("user"));
    const docID = Date.now().toString();

    let parsedTrip;
    try {
      parsedTrip = JSON.parse(TripData);
    } catch (err) {
      console.error("Failed to parse trip JSON:", err);
      toast.error("Trip data could not be saved. Please try again.");
      return;
    }

    await setDoc(doc(db, "AITrips", docID), {
      userSelection: formData,
      tripData: parsedTrip,
      userEmail: user?.email || "anonymous",
      id: docID,
    });

    navigate(`/view-trip/${docID}`);
  };
  return (
    <div className="px-5 sm:px-10 md:px-32 lg:px-56 xl:px-64 mt-10">
      <h2 className="font-bold text-3xl">Tell us your travel preferences🏕️</h2>
      <p className="mt-3 text-gray-500 text-xl">
        Just provide some basic information and our trip planner will generate
        an itinerary based on your preferences.
      </p>

      <div className="mt-20 flex flex-col gap-10">
        {/* --- Destination --- */}
        <div>
          <h2 className="text-xl my-3 font-medium">
            What is your destination of choice?
          </h2>
          <GooglePlacesAutocomplete
            apiKey={import.meta.env.VITE_GOOGLE_PLACE_API_KEY}
            selectProps={{
              place,
              onChange: (v) => {
                setPlace(v);
                handleInputChange("location", v);
              },
            }}
          />
        </div>

        {/* --- Number of Days --- */}
        <div>
          <h2 className="text-xl my-3 font-medium">
            How many days are you want to go
          </h2>
          <input
            type="number"
            placeholder="Ex-3"
            onChange={(e) => handleInputChange("noOfdays", e.target.value)}
            className="w-full sm:w-1/2 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#f56551] transition"
          />
        </div>

        {/* --- Budget --- */}
        <div>
          <h2 className="text-xl my-3 font-medium">What is your Budget?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mt-5">
            {SelectBudgetOptions.map((item, index) => (
              <div
                key={index}
                onClick={() => handleInputChange("budget", item.title)}
                className={`p-4 border rounded-lg hover:shadow-lg transition cursor-pointer text-center ${
                  formData?.budget === item.title &&
                  "bg-gray-100 shadow-xl border-2 border-black"
                }`}
              >
                <div className="text-3xl mb-2">{item.icon}</div>
                <h2 className="text-lg font-semibold">{item.title}</h2>
                <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- Traveler Type --- */}
        <div>
          <h2 className="text-xl my-3 font-medium">
            Adventures are better with the right company — who’s joining you?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mt-5">
            {SelectTravelList.map((item, index) => (
              <div
                key={index}
                onClick={() => handleInputChange("traveler", item.people)}
                className={`p-4 border rounded-lg hover:shadow-lg transition cursor-pointer text-center ${
                  formData?.traveler === item.people &&
                  "bg-gray-100 shadow-xl border-2 border-black"
                }`}
              >
                <div className="text-3xl mb-2">{item.icon}</div>
                <h2 className="text-lg font-semibold">{item.title}</h2>
                <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- Loading Message --- */}
      {loading && (
        <div className="text-center mt-8 animate-pulse text-[#f56551] text-lg font-medium">
          🧠 Generating your travel adventure... please wait!
        </div>
      )}

      {/* --- Button --- */}
      <div className="mt-10 text-center">
        <button
          onClick={onGenerateTrip}
          disabled={loading}
          className="bg-black hover:bg-gray-900 cursor-pointer text-white font-semibold py-3 px-6 rounded-lg shadow-md transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          🚀 {loading ? "Generating..." : "Generate My Trip"}
        </button>
      </div>
      {openDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-11/12 max-w-md text-center space-y-4">
            <h2 className="text-2xl font-bold text-gray-800">
              Sign In Required
            </h2>
            <p className="text-gray-600">
              Please sign in with Google to generate your personalized trip.
            </p>
            <div className="flex justify-center gap-4 mt-4">
              <button
                onClick={login}
                className="flex items-center gap-2 bg-white border px-4 py-2 rounded-md shadow hover:shadow-md transition"
              >
                <FcGoogle size={24} />
                <span className="text-sm font-medium text-gray-800">
                  Sign in with Google
                </span>
              </button>

              <button
                onClick={() => setOpenDialog(false)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-md"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateTrip;
