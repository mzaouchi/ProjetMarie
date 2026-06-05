import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllServices } from "../Redux/Actions/ServiceActions";
import ServiceCard from "./ServiceCard";

const ServicesList = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllServices());
  }, []);

  const services = useSelector(
    (state) => state.ServiceReducer.services
  );

  return (
    <div className="services-page">
      <div className="services-header">
        <h1>Nos Services</h1>
        <p>Découvrez tous les services proposés par nos professionnels.</p>
      </div>

      <div className="services-grid">
        {services.map((el) => (
          <ServiceCard key={el._id} el={el} />
        ))}
      </div>
    </div>
  );
};

export default ServicesList;