import React from 'react';

const LineChart = ({ data, labels, title, height = 300 }) => {
  const maxValue = Math.max(...data.flatMap(d => d.scores));
  const minValue = Math.min(...data.flatMap(d => d.scores));
  const range = maxValue - minValue || 1;
  
  const chartWidth = 600;
  const chartHeight = height - 80;
  const padding = { top: 20, right: 20, bottom: 40, left: 60 };
  
  const getX = (index) => 
    padding.left + (index * (chartWidth - padding.left - padding.right)) / (labels.length - 1);
  
  const getY = (value) => 
    padding.top + ((maxValue - value) * (chartHeight - padding.top - padding.bottom)) / range;

  const createPath = (scores) => {
    return scores.map((score, index) => 
      `${index === 0 ? 'M' : 'L'} ${getX(index)} ${getY(score)}`
    ).join(' ');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">{title}</h3>
      <div className="overflow-x-auto">
        <svg width={chartWidth} height={height} className="min-w-full">
          {/* Grid lines */}
          {[0, 1, 2, 3, 4].map(i => {
            const y = padding.top + (i * (chartHeight - padding.top - padding.bottom)) / 4;
            const value = maxValue - (i * range) / 4;
            return (
              <g key={i}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={chartWidth - padding.right}
                  y2={y}
                  stroke="#f3f4f6"
                  strokeWidth="1"
                />
                <text
                  x={padding.left - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="text-xs fill-gray-500"
                >
                  {Math.round(value)}
                </text>
              </g>
            );
          })}
          
          {/* X-axis labels */}
          {labels.map((label, index) => (
            <text
              key={index}
              x={getX(index)}
              y={chartHeight + 20}
              textAnchor="middle"
              className="text-xs fill-gray-500"
            >
              {label}
            </text>
          ))}
          
          {/* Data lines */}
          {data.map((series, seriesIndex) => (
            <g key={seriesIndex}>
              <path
                d={createPath(series.scores)}
                fill="none"
                stroke={series.color}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="drop-shadow-sm"
              />
              {/* Data points */}
              {series.scores.map((score, pointIndex) => (
                <circle
                  key={pointIndex}
                  cx={getX(pointIndex)}
                  cy={getY(score)}
                  r="4"
                  fill={series.color}
                  className="drop-shadow-sm hover:r-6 transition-all duration-200"
                />
              ))}
            </g>
          ))}
        </svg>
      </div>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-4">
        {data.map((series, index) => (
          <div key={index} className="flex items-center gap-2">
            <div 
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: series.color }}
            />
            <span className="text-sm font-medium text-gray-700">{series.subject}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LineChart;