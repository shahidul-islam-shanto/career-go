import React from "react";
import { useLoaderData, useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "./ViewDetails.css";
import { saveJobApplication } from "../../utility/localStorage";

const ViewDetails = () => {
  const jobs = useLoaderData();
  const { id } = useParams();
  const idInfo = parseInt(id);
  const jobInfo = jobs.find((item) => item.id === idInfo);
  console.log(jobs, jobInfo);

  const notify = () => {
    saveJobApplication(idInfo);
    toast("You have applied successfully !");
  };

  return (
    <div>
      <div className="py-20 bg-nu10">
        <div className="container-2">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-8">
              <div className="">
                <p className="mb-6 text-nu70">
                  <span className="font-bold text-nu20 inline-block pr-2">
                    job Description:
                  </span>
                  {jobInfo.job_description}
                </p>
                <p className="mb-6 text-nu70">
                  <span className="font-bold text-nu20 inline-block pr-2">
                    Job Responsibility:
                  </span>
                  {jobInfo.job_responsibility}
                </p>
                <div className="mb-6">
                  <p className="mb-6 font-bold text-nu20">
                    Educational Requirements:
                  </p>
                  <p className="text-nu70">
                    {jobInfo.educational_requirements}
                  </p>
                </div>
                <div className="">
                  <p className="text-nu20 font-bold mb-4">Experiences:</p>
                  <p className="text-nu70">{jobInfo.experiences}</p>
                </div>
              </div>
            </div>
            <div className="col-span-4">
              <div className="px-8 py-8 bg-nu40 rounded-2xl mb-6">
                <div className=" mb-6">
                  <h4 className="text-nu20 font-bold border-b-[1px] border-primary pb-4 mb-4">
                    Job Details
                  </h4>
                  <div className="">
                    <p className="pr-2 mb-3">
                      <span className="text-nu20 font-bold inline-block">
                        Salary:
                      </span>{" "}
                      {jobInfo.salary}
                      (Per Month)
                    </p>
                    <p>
                      <span className="text-nu20 font-bold inline-block pr-2">
                        Job Title:
                      </span>
                      {jobInfo.job_title}
                    </p>
                  </div>
                </div>
                <div className="">
                  <h4 className="text-nu20 font-bold pb-3 border-b-[1px] border-primary mb-4">
                    Contact Information
                  </h4>
                  <div className="">
                    <p className="text-nu70">
                      <span className="text-nu20 font-bold inline-block">
                        Phone:
                      </span>{" "}
                      {jobInfo.contact_information.phone}
                    </p>
                    <p className="text-nu70">
                      <span className="text-nu20 font-bold inline-block">
                        Email:
                      </span>{" "}
                      {jobInfo.contact_information.email}
                    </p>
                    <p className="text-nu70">
                      <span className="text-nu20 font-bold inline-block">
                        Address:
                      </span>{" "}
                      {jobInfo.contact_information.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="">
                <button onClick={notify} className="btn w-full">
                  Apply Now
                </button>
                <ToastContainer />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewDetails;
