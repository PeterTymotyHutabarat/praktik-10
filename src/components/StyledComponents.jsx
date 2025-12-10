import React from "react";
import styled from "styled-components";

const Card = styled.div`
  border: 1px solid #fbbf24; /* amber border */
  background-color: #fff7e6;
  padding: 12px;
  margin-bottom: 12px;
`;

const Title = styled.h3`
  margin-bottom: 8px;
  font-weight: 600;
`;

const Button = styled.button`
  border: none;
  padding: 4px 8px;
  margin-bottom: 6px;
  cursor: pointer;
  font-size: 14px;
  border-radius: 4px;
  margin-right: 8px;
  &:first-child {
    background-color: #fbbf24;
    color: #fff;
  }
  &:last-child {
    background-color: #9ca3af;
    color: white;
  }
`;

const StyledComponents = () => {
  return (
    <Card>
      <Title>Styled Components</Title>
      <Button>Primary Styled</Button>
      <Button>Default Styled</Button>
      <p>This uses Styled Components (CSS-in-JS)</p>
    </Card>
  );
};

export default StyledComponents;