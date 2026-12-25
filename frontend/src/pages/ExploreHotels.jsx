import React from "react";
import HotelList from "../components/HotelList";

export default function ExploreHotels({ onBookNow }) {
  return (
    <div>
      <HotelList onBookNow={onBookNow} />
    </div>
  );
}