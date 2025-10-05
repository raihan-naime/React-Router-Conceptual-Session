// import React, { useEffect, useState } from "react";
import PlantCard from "../Components/PlantCard";
import { useLoaderData } from "react-router";


const Home = () => {
    // const [plants, setPlants] = useState([])
    // useEffect(()=>{
    //     fetch('https://openapi.programming-hero.com/api/plants')
    //     .then(res => res.json())
    //     .then(data => setPlants(data?.plants)
    //     )
    // }, [])
    // console.log(plants);

    const {plants} = useLoaderData()
    
  return (
    <div>
      
      <main className="min-h-[calc(100vh-285px)]">
        Welcome Home
        <p>Plant Cards</p>
        {/* <p key={plant.id}>{plant.name}</p> */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {
            plants.map(plant => <PlantCard key={plant?.id} plant={plant}></PlantCard>)
        }
        </div>
        </main>
      
    </div>
  );
};

export default Home;
