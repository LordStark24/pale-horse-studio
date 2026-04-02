const Avatar = ({ imageUrl, className }) => {
  return (
    <div className="">
      <img
        src={imageUrl}
        alt="User Avatar"
        className={`rounded-full object-cover border-4 border-white ${className} shadow-xl`}
      />
    </div>
  );
};
export default Avatar;
