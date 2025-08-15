import React, { useEffect, useState } from "react";
import FeatureDev from "../FeaturedDev/FeatureDev";
import "./FeaturedJobs.css";

const FeaturedJobs = () => {
  const [features, setFeatures] = useState([]);
  const [smallData, setSmallData] = useState(4);

  useEffect(() => {
    fetch("jobs.json")
      .then((res) => res.json())
      .then((data) => setFeatures(data));
  }, []);
  console.log(features);

  return (
    <>
      <div className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h1 className="mb-4">Featured Jobs</h1>
            <p>
              Explore thousands of job opportunities with all the information
              you need. Its your future
            </p>
          </div>
          <div className="">
            <div className="grid grid-cols-12 justify-center gap-6 mb-14">
              {features.slice(0, smallData).map((item) => (
                <FeatureDev key={item.id} featureDev={item} />
              ))}
            </div>
            <div className="text-center">
              <div className={smallData === features.length ? "hidden" : ""}>
                <button
                  onClick={() => setSmallData(features.length)}
                  className="btn px-4 py-2 rounded-lg text-nu10 font-semibold"
                >
                  See All Jobs
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FeaturedJobs;
