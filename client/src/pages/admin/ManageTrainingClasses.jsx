import ListAllClasses from "../../components/admin/ListAllClasses";
import ListnRemoveClass from "../../components/admin/ListnRemoveClass";
import UpdateTraining from "../../components/admin/UpdateTraining";

const ManageTrainingClasses = () => {
  return (
    <div className="flex flex-col mt-20">
      <div className="p-5">
        <UpdateTraining />
      </div>
      <div className="p-5">
        <ListnRemoveClass />
      </div>
    </div>
  );
};
export default ManageTrainingClasses;
