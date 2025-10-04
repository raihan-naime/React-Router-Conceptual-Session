import React from "react";
import { Link } from "react-router";

const PlantCard = ({ plant }) => {
    const {id, name, image, category, price } = plant
    // console.log(plant);
    
  return (
    <div className="card  p-5 bg-gray-50 hover:bg-gray-200 shadow-sm">
      <figure className="overflow-hidden">
        <img className="h-100 w-full object-cover"
          src={image}
          alt={name}
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">Name: {name}</h2>
        <p>
          Category: {category}
        </p>
        <span> Price {price} Taka</span>
        <div className="card-actions justify-end">
          <Link to={`/plant-details/${id}`} className="btn btn-primary">View Details</Link>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;
