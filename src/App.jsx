import React from "react";
import TodoFrom from "./components/TodoFrom";
import Particles from "./Particles";
function App() {
  return (
    <div className="w-full h-screen bg-black flex justify-center items-center ">
      <div
        style={{
          width: "100%",
          height: "560px",
          position: "relative",
          backgroundColor: "black",
          color: "white",
        }}
      >
        <Particles
          particleColors={["#ffffff", "#ffffff"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={80}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>
      <div className='absolute flex flex-col justify-start items-center top-10 w-full'>
        <TodoFrom />
      </div>
    </div>
  );
}

export default App;
