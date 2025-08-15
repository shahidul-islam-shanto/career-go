import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { getStorageJobApplication } from "../../utility/localStorage";
import "./Applied.css";

const Applied = () => {
  const appliedData = useLoaderData();
  const [appliedNow, setAppliedNow] = useState([]);
  const [displayJob, setDisplayJob] = useState([]);

  const handleAppliedJob = (filter) => {
    if (filter === "all") {
      setDisplayJob(appliedNow);
    } else if (filter === "remote") {
      const remoteJob = appliedNow.filter(
        (job) => job.remote_or_onsite === "Remote"
      );
      setDisplayJob(remoteJob);
    } else if (filter === "onsite") {
      const onsiteJob = appliedNow.filter(
        (job) => job.remote_or_onsite === "Onsite"
      );
      setDisplayJob(onsiteJob);
    }
  };

  useEffect(() => {
    const storageJobId = getStorageJobApplication();
    if (appliedData.length > 0) {
      const jobApplication = appliedData.filter((job) =>
        storageJobId.includes(job.id)
      );
      setAppliedNow(jobApplication);
      setDisplayJob(jobApplication);
      // console.log(jobApplication);
    }
  }, []);
  return (
    <>
      <div className="py-20">
        <div className="container-2">
          <div className="flex justify-end items-center mb-10">
            <div className="dropdown dropdown-bottom">
              <div tabIndex={0} role="button" className="btn m-1">
                Click ⬇️
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content menu bg-nu20 rounded-box z-1 w-52 p-2 shadow-sm"
              >
                <li onClick={() => handleAppliedJob("all")}>
                  <button className="text-nu10">All</button>
                </li>
                <li onClick={() => handleAppliedJob("remote")}>
                  <button className="text-nu10">Remote</button>
                </li>
                <li onClick={() => handleAppliedJob("onsite")}>
                  <button className="text-nu10">
                    Onsite
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="">
            <h1>Applied Jobs: {appliedNow.length}</h1>
            <ul className="">
              {displayJob.map((item) => (
                <li
                  key={item.id}
                  className="mb-2 border-2 border-primary px-6 py-6 rounded-3xl"
                >
                  <div className="grid grid-cols-12 gap-6 items-center">
                    <div className="col-span-10">
                      <div className="">
                        <img className="" src={item.logo} alt="" />
                        <p className="mb-2">{item.job_title}</p>
                        <p className="mb-2">{item.company_name}</p>
                        <p className="mb-2">{item.job_title}</p>
                        <p className="mb-2">{item.remote_or_onsite}</p>
                      </div>
                    </div>
                    <div className="col-span-2">
                      <button className="btn">View Details</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Applied;
