 import React from "react";
 import "./styles.css";

const Home = () => {
  const profile = [
    "Choveu confete no deserto, e os cactos dançaram bolero. No fim, o relógio decidiu parar só para ver o tempo se perder."
  ];

  return (
    <main className="main-content">
      {profile.map((text, index) => (
        <ProfileCard key={index} text={text} />
      ))}
    </main>
  );
};

export default Home;
