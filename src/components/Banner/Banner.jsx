import React from "react";

const Banner = () => {
  return (
    <>
      <div className="">
        <div className="container">
          <div className=" bg-nu10">
            <div className="grid grid-cols-12 gap-6 items-center">
              <div className="col-span-6">
                <h1 className="text-5xl font-bold">
                  <span className="display-3">One Step</span>
                  <span className="display-3">Closer To Your</span>
                  <span className="display-3 text-primary">Dream Job</span>
                </h1>
                <p className="py-6 text-nu70">
                  Explore thousands of job opportunities with all the
                  information you need. Its your future. Come find it. Manage
                  all your job application from start to finish.
                </p>
                <button className="btn btn-primary">Get Started</button>
              </div>
              <div className="col-span-6">
                <img
                  src="../../../public/images/hero.png"
                  className=" rounded-lg w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
