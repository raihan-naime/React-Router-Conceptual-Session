import React from "react";
import { Link, useNavigate } from "react-router";

const PlantCard = ({ plant }) => {
    const {id, name, image, category, price } = plant
    // console.log(plant);
    const navigate = useNavigate()
    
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
          <Link state={plant} to={`/plant-details/${id}`} className="btn btn-primary">View Details</Link>
          <button onClick={()=> navigate(`/plant-details/${id}`, {state: plant})} className="btn btn-primary">View Details Button</button>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;
