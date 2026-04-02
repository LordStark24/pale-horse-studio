import logo from "../assets/salogolong.png";

function LogoBottom() {
  return (
    <div className="bg-white flex h-[15vh] md:h-[30vh] justify-center items-center">
      <img className="w-6/12 md:w-6/12 md:p-16" src={logo} alt="" />
    </div>
  );
}

export default LogoBottom;
