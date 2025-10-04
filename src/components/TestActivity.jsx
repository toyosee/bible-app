import React from 'react'

const TestActivity = ({carDetails}) => {
  return (
    <div>
      <div>TestActivity</div>
      {carDetails.map((car, index) => (
        <div key={index} className="p-4 bg-white shadow-lg rounded-lg w-full max-w-md mb-4">
          <h2 className="text-lg font-semibold text-gray-700">{car.name}</h2>
          <p className="text-gray-500">Model: {car.model}</p>                     
          <p className="text-gray-500">Year: {car.year}</p>
          <p className="text-gray-500">Price: ${car.price}</p>
        </div>
      ))}
    </div>
  )
}

export default TestActivity