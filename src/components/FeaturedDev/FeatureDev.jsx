import { MapPin, CurrencyBtc } from "phosphor-react";
import "./FeatureDev.css";
import { Link } from "react-router-dom";

const FeatureDev = ({ featureDev }) => {
  // console.log("featured devolaper is ready", featureDev);
  const {
    id,
    logo,
    job_title,
    company_name,
    location,
    salary,
    job_type,
    remote_or_onsite,
  } = featureDev;

  return (
    <>
      <div className="col-span-6">
        <div className="border-2 border-nu40 px-8 py-8 rounded-xl w-full h-full">
          <img className="mb-6" src={logo} alt="" />
          <h4 className="mb-5">{job_title}</h4>
          <p className="mb-5">{company_name}</p>
          <div className="flex items-center gap-3 mb-5">
            <p className="border-2 border-primary text-primary px-4 py-1 rounded-lg">
              {job_type}
            </p>
            <p className="border-2 border-primary text-primary px-4 py-1 rounded-lg">
              {remote_or_onsite}
            </p>
          </div>
          <div className="flex items-center gap-3 mb-5">
            <p className="flex items-center gap-1">
              <span>
                <MapPin size={24} />
              </span>
              {location}
            </p>
            <p className="flex items-center gap-1">
              <span>
                <CurrencyBtc size={24} />
              </span>
              Salary: {salary}
            </p>
          </div>
          <div className="">
            <Link to={`/viewDetails/${id}`}>
              <button className="btn">View Details</button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default FeatureDev;
