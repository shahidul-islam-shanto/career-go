import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="px-20 py-20 bg-nu50 ">
        <div className="container-2">
          <div className="grid grid-cols-12 gap-6 ">
            <div className="col-span-4">
              <h3 className="mb-4 text-nu10">CareerHub</h3>
              <p className="text-nu60">
                There are many variations of passages <br /> of Lorem Ipsum ,
                but the majority have <br /> suffered alteration in some form.
              </p>
            </div>
            <div className="col-span-2">
              <div className="">
                <h5 className="font-bold mb-4 text-nu10">Company</h5>
                <a className="block text-nu60 mb-2">About Us</a>
                <a className="block text-nu60 mb-2">Work</a>
                <a className="block text-nu60 mb-2">Latest News</a>
                <a className="block text-nu60 ">Careers</a>
              </div>
            </div>
            <div className="col-span-2">
              <div className="">
                <h5 className="font-bold mb-4 text-nu10">Product</h5>
                <a className="block text-nu60 mb-2">Prototype</a>
                <a className="block text-nu60 mb-2">Plans & Pricing</a>
                <a className="block text-nu60 mb-2">Customers</a>
                <a className="block text-nu60 ">Integrations</a>
              </div>
            </div>
            <div className="col-span-2">
              <div className="">
                <h5 className="font-bold mb-4 text-nu10">Support</h5>
                <a className="block text-nu60 mb-2">Help Desk</a>
                <a className="block text-nu60 mb-2">Sales</a>
                <a className="block text-nu60 mb-2">Become a Partner</a>
                <a className="block text-nu60 ">Developers</a>
              </div>
            </div>
            <div className="col-span-2">
              <div className="">
                <h5 className="font-bold mb-4 text-nu10">Contact</h5>
                <a className="block text-nu60 mb-2">524 Broadway , NYC</a>
                <a className="block text-nu60 ">+1 777 - 978 - 5570</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
