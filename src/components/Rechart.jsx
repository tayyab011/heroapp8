import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Rechart = ({ data }) => {
  return (
    <div className="w-full flex justify-center">
        
      <ResponsiveContainer width="95%" height={300}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 20, right: 30, left: 50, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
         
          <XAxis type="number" />
        
          <YAxis dataKey="name" type="category" />
          <Tooltip />
          <Bar dataKey="count" fill="#FF8C00" barSize={25} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Rechart;
