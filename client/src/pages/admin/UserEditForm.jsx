// File: components/UserSearchView.js

import UserSearch from "../../components/admin/userInfo/UserSearch";
import UpdateUser from "../../components/admin/userInfo/UpdateUser";

const UserSearchView = () => {
  return (
    <div className="flex flex-row mt-40">
      <UserSearch />
      <UpdateUser />
    </div>
  );
};

export default UserSearchView;
