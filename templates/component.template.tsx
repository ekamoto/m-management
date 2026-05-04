import React from "react";

type Props = {
  title: string;
};

export const ComponentName: React.FC<Props> = ({ title }) => {
  return (
    <div>
      <h1>{title}</h1>
    </div>
  );
};