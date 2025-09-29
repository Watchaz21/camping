import LandmarkCard from "../card/LandmarkCard";

//type landmark !!
const LandmarkList = ({ landmarks }) => {
  return (
    <div>
      {landmarks.map((landmark) => {
        return <LandmarkCard key={landmark.id} landmark={landmark} />;
      })}
    </div>
  );
};
export default LandmarkList;
