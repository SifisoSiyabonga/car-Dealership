import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getProduct } from "../services/products.js";
import { FaPhoneAlt, FaLocationArrow, FaStar } from "react-icons/fa";

const ViewProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [status, setStatus] = useState("loading"); // loading | ready | missing | error

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    getProduct(id)
      .then((found) => {
        if (cancelled) return;
        if (!found) {
          setStatus("missing");
          return;
        }
        setProduct(found);
        setMainImage(found.background_image);
        setStatus("ready");
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (status === "loading") return <div className="p-8 text-center">Loading...</div>;
  if (status === "missing") {
    return (
      <div className="p-8 text-center">
        <p className="mb-4">This car could not be found. It may have been sold.</p>
        <Link to="/" className="text-blue-500 underline">Back to all cars</Link>
      </div>
    );
  }
  if (status === "error") return <div className="p-8 text-center text-red-500">Error loading this car.</div>;

  const images = [product.background_image, ...(product.additional_images || [])];

  return (
    <div className="flex p-8 space-x-8">
      <div className="flex flex-col w-2/3">
      <div
          className="relative bg-cover bg-center h-96 rounded-lg"
          style={{ backgroundImage: `url(${mainImage})` }}
        >
          <div className="absolute top-0 left-0 p-4 text-white bg-opacity-50 w-full h-full flex justify-center items-center flex-col">
            <h2 className="text-3xl font-bold">{product.name}</h2>
            <p className="text-xl mt-2">R{Number(product.price).toLocaleString("en-ZA")}</p>
            <div className="flex space-x-4 mt-4">
              <div className="flex items-center">
                <FaStar className="text-yellow-400" />
                <span className="ml-2">{product.dealer_rating}</span>
              </div>
              <div className="flex items-center">
                <FaLocationArrow className="text-white" />
                <span className="ml-2">{product.location}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex space-x-4 mt-4">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Product image ${index + 1}`}
              className="w-32 h-32 object-cover rounded-lg cursor-pointer hover:opacity-80"
              onClick={() => setMainImage(image)} 
            />
          ))}
        </div>
        <div className="mt-6">
          <h3 className="text-2xl font-semibold">Specifications</h3>
          <ul className="mt-2">
            <li><strong>Type/Model:</strong> {product.typeor_model}</li>
            <li><strong>Drive Type:</strong> {product.drive_type}</li>
            <li><strong>Transmission:</strong> {product.transmission}</li>
            <li><strong>Fuel Type:</strong> {product.fuel_type}</li>
            <li><strong>Engine Capacity:</strong> {product.engine_capacity}L</li>
            <li><strong>Mileage:</strong> {Number(product.mileage).toLocaleString("en-ZA")} km</li>
            <li><strong>Fuel Consumption:</strong> {product.consumption} L/100 km</li>
          </ul>
        </div>
      </div>
      <div className="w-1/3 bg-gray-100 p-6 rounded-lg">
        <h3 className="text-2xl font-semibold mb-4">Dealer Information</h3>
        <div className="mb-4">
          <p><strong>Dealer Name:</strong> {product.dealer?.name}</p>
          <div className="flex items-center mt-2">
            <FaPhoneAlt className="text-blue-500" />
            <span className="ml-2">{product.dealer?.contact_number}</span>
          </div>
          <div className="flex items-center mt-2">
            <FaLocationArrow className="text-blue-500" />
            <span className="ml-2">{product.dealer?.location}</span>
          </div>
        </div>
        <form className="mt-6 space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold">Your Name</label>
            <input
              type="text"
              id="name"
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-semibold">Your Email</label>
            <input
              type="email"
              id="email"
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-semibold">Your Message</label>
            <textarea
              id="message"
              rows="4"
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600"
          >
            Contact Dealer
          </button>
        </form>
      </div>
    </div>
  );
};

export default ViewProduct;
