import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useLoaderData, useParams } from "react-router";

const PlantDetails = () => {
  // const { id } = useParams();
  // // console.log(id);

  // const [plant, setPlant] = useState([]);
  // useEffect(() => {
  //   // fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
  //   //   .then((res) => res.json())
  //   //   .then((data) => setPlant(data?.plants));
  //   // fetch data using axios
  //   axios(`https://openapi.programming-hero.com/api/plant/${id}`)
  //     .then((data) => setPlant(data?.data.plants));
  // }, [id]);

  const {data} = useLoaderData()
  
  const { name, description, category, price, image } = data.plants;

  return (
    <div className="card max-w-5xl mx-auto p-5 bg-gray-50 hover:bg-gray-200 shadow-sm">
      <figure className="overflow-hidden">
        <img className="h-full w-full  object-cover" src={image} alt={name} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">Name: {name}</h2>
        <p>{description}</p>
        <p>Category: {category}</p>
        <span> Price {price} Taka</span>
        <div className="card-actions justify-end">
          <button className="btn btn-primary">Add to cart</button>
        </div>
        
      </div>
    </div>
  );
};

export default PlantDetails;
