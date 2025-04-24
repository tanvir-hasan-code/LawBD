import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from "recharts";

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;
  const getPath = (x, y, width, height) =>
    `M${x},${y + height}
     C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3} ${
      x + width / 2
    }, ${y}
     C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${
      x + width
    }, ${y + height}
     Z`;
  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};

const renderCustomBarLabel = ({ x, y, width, value }) => {
  return (
    <text
      x={x + width / 2}
      y={y - 10}
      fill="#666"
      textAnchor="middle"
      fontSize={12}
    >
      {`${value} TAKA`}
    </text>
  );
};

const getRandomColor = () => {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

const BarCharts = ({ bookedLawyers }) => {
  const appointmentId = JSON.parse(localStorage.getItem("appointments")) || [];
  const getLocastorageId = bookedLawyers.filter((lawyer) =>
    appointmentId.includes(lawyer.id)
  );

  const chartData = getLocastorageId.map((lawyer) => ({
    ...lawyer,
    fill: getRandomColor(),
  }));
  const getTicks = (max) => {
    const ticks = [];
    for (let i = 0; i <= max + 100; i += 100) {
      ticks.push(i);
    }
    return ticks;
  };

  const maxFee = Math.max(
    ...chartData.map((lawyer) => lawyer.consultation_fee)
  );

  return (
    <div>
      <ResponsiveContainer
        className="mx-auto bg-base-300 p-4 rounded-2xl border"
        width="80%"
        height={500}
      >
        <BarChart width={600} height={300} data={chartData}>
          <XAxis dataKey="name" />
          <CartesianGrid stroke="#ccc" strokeDasharray="5 5"></CartesianGrid>
          <YAxis dataKey="consultation_fee" ticks={getTicks(maxFee)} />
          <Tooltip />
          <Bar
            dataKey="consultation_fee"
            fill={({ payload }) => payload.fill}
            shape={<TriangleBar />}
            label={renderCustomBarLabel}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarCharts;
