import React from "react";
import { Outlet, useNavigation } from "react-router";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import LoadingSpinner from "../Components/LoadingSpinner";

const RootLayout = () => {
  const navigation = useNavigation();
  console.log(navigation.state);

  return (
    <div>
      <Navbar></Navbar>
      {
        navigation?.state === 'loading' ? <LoadingSpinner></LoadingSpinner> : <main className="min-h-[calc(100vh-285px)]">
        <Outlet></Outlet>
      </main>
      }
      <Footer></Footer>
    </div>
  );
};

export default RootLayout;
