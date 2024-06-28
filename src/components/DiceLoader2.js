import React from 'react';
import styled, { keyframes } from 'styled-components';

const revolve = keyframes`
  0% {
    transform: rotate3d(0, 1, 1, 0deg) rotate3d(1, 0, 1, 0deg) rotate3d(1, 1, 0, 0deg);
  }
  20% {
    transform: rotate3d(0, 1, 1, 72deg) rotate3d(1, 0, 1, 72deg) rotate3d(1, 1, 0, 72deg);
  }
  40% {
    transform: rotate3d(0, 1, 1, 148deg) rotate3d(1, 0, 1, 148deg) rotate3d(1, 1, 0, 148deg);
  }
  60% {
    transform: rotate3d(0, 1, 1, 216deg) rotate3d(1, 0, 1, 216deg) rotate3d(1, 1, 0, 216deg);
  }
  80% {
    transform: rotate3d(0, 1, 1, 288deg) rotate3d(1, 0, 1, 288deg) rotate3d(1, 1, 0, 288deg);
  }
  100% {
    transform: rotate3d(0, 1, 1, 360deg) rotate3d(1, 0, 1,360deg) rotate3d(1, 1, 0, 360deg);
  }
`;

const LoaderViewPort = styled.div`
  
  display: flex;
  justify-content: center;
  align-items: center;
`;

const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  transform: rotateX(90deg);
  transform-style: preserve-3d;
  animation: ${revolve} 5s ease infinite;
`;

const Side = styled.div`
  background-color: rgba(255, 255, 255, 1);
  padding: 0.288rem; /* Adjusted padding for 10% reduction */
  position: absolute;
  width: 2.304em; /* Adjusted width for 10% reduction */
  aspect-ratio: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 4px solid black;
`;

const Dot = styled.div`
  width: 0.288rem; /* Adjusted width for 10% reduction */
  aspect-ratio: 1;
  background-color: white;
  border-radius: 50%;
`;

const DotContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-around;
  align-items: center;
  
`;

const SubDotContainer = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
`;

const Front = styled(Side)`
  transform: translateZ(1.152rem); /* Adjusted translation for 10% reduction */
  background-color: #5488f0;
`;

const Back = styled(Side)`
  transform: translateZ(-1.152rem); /* Adjusted translation for 10% reduction */
  background-color: #5488f0;
  ${DotContainer} {
    transform: rotate(-45deg);
  }
`;

const Left = styled(Side)`
  transform: rotateY(90deg) translateZ(1.152rem); /* Adjusted translation for 10% reduction */
  background-color: #5488f0;
  ${DotContainer} {
    transform: rotate(45deg);
  }
`;

const Right = styled(Side)`
background-color: #5488f0;
  transform: rotateY(90deg) translateZ(-1.152rem); /* Adjusted translation for 10% reduction */
`;

const Bottom = styled(Side)`
background-color: #5488f0;
  transform: translateY(1.152rem) rotateX(90deg); /* Adjusted translation for 10% reduction */
`;

const Top = styled(Side)`
background-color: #5488f0;
  transform: translateY(-1.152rem) rotateX(90deg); /* Adjusted translation for 10% reduction */
`;

const DiceLoader2 = () => (
  <LoaderViewPort>
    <LoaderContainer>
      <Front>
        <Dot />
      </Front>
      <Back>
        <DotContainer>
          <Dot />
          <Dot />
          <Dot />
        </DotContainer>
      </Back>
      <Left>
        <DotContainer>
          <Dot />
          <Dot />
        </DotContainer>
      </Left>
      <Right>
        <DotContainer>
          <SubDotContainer>
            <Dot />
            <Dot />
          </SubDotContainer>
          <SubDotContainer>
            <Dot />
            <Dot />
          </SubDotContainer>
        </DotContainer>
      </Right>
      <Top>
        <DotContainer>
          <SubDotContainer>
            <Dot />
            <Dot />
          </SubDotContainer>
          <SubDotContainer>
            <Dot />
          </SubDotContainer>
          <SubDotContainer>
            <Dot />
            <Dot />
          </SubDotContainer>
        </DotContainer>
      </Top>
      <Bottom>
        <DotContainer>
          <SubDotContainer>
            <Dot />
            <Dot />
          </SubDotContainer>
          <SubDotContainer>
            <Dot />
            <Dot />
          </SubDotContainer>
          <SubDotContainer>
            <Dot />
            <Dot />
          </SubDotContainer>
        </DotContainer>
      </Bottom>
    </LoaderContainer>
  </LoaderViewPort>
);

export default DiceLoader2;
