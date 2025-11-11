import React, { useState } from "react";
import FilterSidebar from "../../src/components/Brides/FilterSidebarGroom";
import ProfileCard from "../../src/components/Brides/GroomCard";
import Img1 from "../assets/Groom/Img1.jpg";
import Img2 from "../assets/Groom/Img2.jpg";
import Img3 from "../assets/Groom/Img3.jpg";
import Img4 from "../assets/Groom/Img4.png";
import Img5 from "../assets/Groom/Img5.png";
import Img6 from "../assets/Groom/Img6.png";

const Grooms = () => {
  const [profiles, setProfiles] = useState([
    {
      id: "1",
      name: "Vinayak",
      birthDate: "31-10-2003 (22 Yrs)",
      height: "5'03\"",
      education: "ENGINEER",
      occupation: "NOT WORKING",
      city: "KOLHAPUR",
      caste: "96 KULI MARATHA",
      image: Img1,
    },
    {
      id: "2",
      name: "Shubham",
      birthDate: "31-10-2003 (22 Yrs)",
      height: "5'03\"",
      education: "ENGINEER",
      occupation: "NOT WORKING",
      city: "SANGLI",
      caste: "96 KULI MARATHA",
      image: Img2,
    },
    {
      id: "3",
      name: "Piyush",
      birthDate: "31-10-2003 (22 Yrs)",
      height: "5'03\"",
      education: "ENGINEER",
      occupation: "NOT WORKING",
      city: "SANGLI",
      caste: "96 KULI MARATHA",
      image: Img3,
    },
    {
      id: "4",
      name: "Suhas",
      birthDate: "31-10-2003 (22 Yrs)",
      height: "5'03\"",
      education: "ENGINEER",
      occupation: "NOT WORKING ",
      city: "SANGLI",
      caste: "96 KULI MARATHA",
      image: Img4,
    },
    {
      id: "5",
      name: "Aditya",
      birthDate: "31-10-2003 (22 Yrs)",
      height: "5'03\"",
      education: "ENGINEER",
      occupation: "NOT WORKING",
      city: "SANGLI",
      caste: "96 KULI MARATHA",
      image: Img5,
    },
    {
      id: "6",
      name: "Mangesh",
      birthDate: "31-10-2003 (22 Yrs)",
      height: "5'03\"",
      education: "ENGINEER",
      occupation: "NOT WORKING",
      city: "SANGLI",
      caste: "96 KULI MARATHA",
      image: Img6,
    },
  ]);

  const handleSearch = () => {
    // TODO: apply filter logic based on sidebar selections
    console.log("Search clicked");
  };

  const handleCancel = () => {
    // TODO: reset filters/selections
    console.log("Cancel clicked");
  };

  return (
    <div className="flex flex-col md:flex-row  p-6 bg-gray-50 min-h-screen">
      <FilterSidebar onSearch={handleSearch} onCancel={handleCancel} />
      <section className="flex-1 space-y-6">
        {profiles.map((profile) => (
          <ProfileCard key={profile.id} profile={profile} />
        ))}
      </section>
    </div>
  );
};

export default Grooms;
