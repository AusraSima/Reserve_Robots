import { useState } from "react";

const RobotCard = ({ robot }) => {
  const [reservation, setReservation] = useState(robot.reserved);

  const changeReservation = () => {
    setReservation((prev) => !prev);
  };

  return (
    <div
      key={robot.id}
      className={`
                    robot-card flex flex-col justify-center items-center p-4
                    ${reservation ? "bg-green-200 grayscale" : "bg-green-200"}
                    : "backdrop-grayscale"
            `}
    >
      <img src={robot.avatar} alt={`${robot.name} avatar`} className="mb-2" />
      <h3 className="font-bold">{robot.name}</h3>
      <p>{robot.email}</p>
      <button
        onClick={changeReservation}
        className="mt-2 px-3 py-1 bg-blue-500 text-white rounded"
      >
        {robot.reserved === true ? "Reserved" : "Reserve"}
      </button>
    </div>
  );
};

export default RobotCard;
