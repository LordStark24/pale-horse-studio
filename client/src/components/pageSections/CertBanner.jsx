const CertBanner = ({ title, description, tagLine }) => {
  return (
    <div className="flex flex-col justify-center lg:h-64 text-center items-center p-5 ">
      <h1 className="text-2xl lg:text-4xl mt-5 font-bold text-sky-900 uppercase">
        {title}
      </h1>
      <h2 className="text-lg mt-5 lg:mt-0 lg:text-2xl text-sky-900 my-2 lg:mx-40">
        {description}
      </h2>
      <h2 className="text-2xl text-sky-900 my-2 md:mx-40">{tagLine}</h2>
      {/* <h1 className="text-3xl mt-14 font-bold text-sky-950 uppercase">
        Which certification is right for you?
      </h1> */}
    </div>
  );
};
export default CertBanner;
