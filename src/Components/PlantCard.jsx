import React from "react";

const PlantCard = ({ plant }) => {
    const {id, name, image, description, price } = plant
    console.log(plant);
    
  return (
    <div className="card  p-5 bg-gray-200 hover:bg-gray-50 shadow-sm">
      <figure className="overflow-hidden">
        <img className="h-100 w-full object-cover"
          src={image}
          alt={name}
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">Name: {name}</h2>
        <p>
          Category: {description}
        </p>
        <span> Price {price} Taka</span>
        <div className="card-actions justify-end">
          <button className="btn btn-primary">View Details</button>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;
