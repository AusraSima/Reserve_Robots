import RobotCard from "./RobotCard";

const RobotsList = (props) => {
  return (
    <div className="grid grid-cols-3 gap-4 w-screen min-h-screen bg-green-500 p-20">
      {props.robots.map((robot) => (
        <div key={robot.id}>
          <RobotCard robot={robot} />
        </div>
      ))}
    </div>
  );
};

export default RobotsList;