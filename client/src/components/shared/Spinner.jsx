import React from "react";
import styled, { keyframes } from "styled-components";

// Keyframes for spinning and pulsating
const spin = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const pulsate = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
`;

// Styled hexagon component
const Hexagon = styled.div`
  width: 100px;
  height: 57.74px;
  background-color: blue;
  position: relative;
  margin: 28.87px 0;
  animation: ${spin} 3s linear infinite, ${pulsate} 1.5s ease-in-out infinite;
  clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
  border-radius: 8px; /* Adjust for rounded corners */
`;

const HexagonBeforeAfter = styled.div`
  content: "";
  position: absolute;
  width: inherit;
  height: inherit;
  top: 0;
  left: 0;
  z-index: -1;
  background: inherit;
  clip-path: inherit;
  border-radius: inherit; /* Apply same border-radius */
`;

const HexagonBefore = styled(HexagonBeforeAfter)`
  transform: translateY(-57.74px);
`;

const HexagonAfter = styled(HexagonBeforeAfter)`
  transform: translateY(57.74px);
`;

const Spinner = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <Hexagon>
        <HexagonBefore />
        <HexagonAfter />
      </Hexagon>
    </div>
  );
};

export default Spinner;
