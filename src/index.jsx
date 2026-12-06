import React from "react";
import { Composition } from "remotion";

const Afandi = () => {
  return (
    <div style={{
      width: "100%",
      height: "100%",
      background: "#87CEEB",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      fontSize: 60,
      color: "white"
    }}>
      <div>😊</div>
      <h1>Afandi Cartoon</h1>
      <p>Кызыктуу окуялар башталат!</p>
    </div>
  );
};

export const RemotionRoot = () => (
  <Composition
    id="AfandiCartoon"
    component={Afandi}
    durationInFrames={300}
    fps={30}
    width={1920}
    height={1080}
  />
);
