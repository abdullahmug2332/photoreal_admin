import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { baseURL } from "../../API/baseURL";
import Loader from "../components/Loader";
import Slider from "../components/Slider"
import img1 from '../assets/products/01.jpg'
import img2 from '../assets/products/02.jpg'
import img3 from '../assets/products/03.jpg'
import img4 from '../assets/products/04.jpg'
import img5 from '../assets/products/05.jpg'
import img6 from '../assets/products/06.jpg'
import img7 from '../assets/products/07.jpg'
import img8 from '../assets/products/08.jpg'
import img9 from '../assets/products/09.jpg'
import img10 from '../assets/products/10.jpg'
import img11 from '../assets/products/11.jpg'
import img12 from '../assets/products/12.jpg'
import img13 from '../assets/products/13.png'
import img14 from '../assets/products/14.jpg'
import img15 from '../assets/products/15.jpg'
import img16 from '../assets/products/16.jpg'
import img17 from '../assets/products/17.png'
import img18 from '../assets/products/18.png'
import img19 from '../assets/products/19.jpg'
import img20 from '../assets/products/20.jpg'
import img21 from '../assets/products/21.jpg'
import img22 from '../assets/products/22.jpg'
import img23 from '../assets/products/23.jpg'
import img24 from '../assets/products/24.jpg'
import img25 from '../assets/products/25.jpg'
import img26 from '../assets/products/26.jpeg'
import img27 from '../assets/products/27.jpg'
import img28 from '../assets/products/28.jpg'
import img29 from '../assets/products/29.png'
import img30 from '../assets/products/30.jpg'
import img31 from '../assets/products/31.jpg'
import img32 from '../assets/products/32.jpg'
import img33 from '../assets/products/33.jpg'
import img34 from '../assets/products/34.jpg'

const EditHomeData = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const toggle = useSelector((state) => state.toggle.value);

  const images = [
    img1, img2, img3, img4, img5, img6, img7, img8, img9, img10,
    img11, img12, img13, img14, img15, img16, img17, img18, img19, img20,
    img21, img22, img23, img24, img25, img26, img27, img28, img29, img30,
    img31, img32, img33, img34
  ]
  // Fetch the home JSON
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${baseURL}/`);
        setData(res.data);
      } catch (err) {
        console.error(err);
        alert("Error fetching data");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  if (!data) return <Loader />;

  const handleChange = (section, key, value, index = null, subKey = null) => {
    setData((prev) => {
      const newData = { ...prev };

      if (index !== null && subKey !== null) {
        // For nested arrays like services.cards or products.productsData
        newData[section][key][index][subKey] = value;
      } else if (index !== null) {
        // For arrays of strings like about.paragraphs
        newData[section][key][index] = value;
      } else {
        newData[section][key] = value;
      }

      return newData;
    });
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await axios.put(`${baseURL}/`, data);
      alert("Home page updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating home page data.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={`${toggle === false
        ? "w-full"
        : "md:w-[80%] lg:w-[82%] xl:w-[85%] 2xl:w-[87%]"
        } duration-500 font-semibold ml-auto py-[20px] px-[30px] mt-[40px] p-6 space-y-9`}
    >
      {isLoading && <Loader />}
      <Slider />

      {/* Hero Section */}
      <div>
        <h2 className="text-lg font-bold">Hero Section</h2>
        <input
          type="text"
          value={data.hero.title}
          onChange={(e) => handleChange("hero", "title", e.target.value)}
          className="w-full border p-2 rounded mb-2"
          placeholder="Hero Title"
        />
        <input
          type="text"
          value={data.hero.subTitle}
          onChange={(e) => handleChange("hero", "subTitle", e.target.value)}
          className="w-full border p-2 rounded"
          placeholder="Hero Subtitle"
        />
        {/* Save Button */}
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
        >
          Save Changes
        </button>
      </div>

      {/* About Section */}
      <div>
        <h2 className="text-lg font-bold mt-4">About Section</h2>
        <input
          type="text"
          value={data.about.title}
          onChange={(e) => handleChange("about", "title", e.target.value)}
          className="w-full border p-2 rounded mb-2"
          placeholder="About Title"
        />
        <input
          type="text"
          value={data.about.titleHighlight}
          onChange={(e) => handleChange("about", "titleHighlight", e.target.value)}
          className="w-full border p-2 rounded mb-2"
          placeholder="Title Highlight"
        />
        <h3 className="font-semibold mt-2">Paragraphs:</h3>
        {data.about.paragraphs.map((para, idx) => (
          <textarea
            key={idx}
            value={para}
            onChange={(e) => handleChange("about", "paragraphs", e.target.value, idx)}
            className="w-full border p-2 rounded mb-2"
          />
        ))}
        {/* Save Button */}
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
        >
          Save Changes
        </button>
      </div>

      {/* Services Section */}
      <div>
        <h2 className="text-lg font-bold mt-4">Services Section</h2>
        <input
          type="text"
          value={data.services.title}
          onChange={(e) => handleChange("services", "title", e.target.value)}
          className="w-full border p-2 rounded mb-2"
        />
        <input
          type="text"
          value={data.services.titleHighlight}
          onChange={(e) => handleChange("services", "titleHighlight", e.target.value)}
          className="w-full border p-2 rounded mb-2"
        />
        {/* Save Button */}
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
        >
          Save Changes
        </button>

        <h3 className="font-semibold mt-2">Service Cards:</h3>
        {data.services.cards.map((card, idx) => (
          <div key={idx} className="mb-2 border p-2 rounded">
            <input
              type="text"
              value={card.heading}
              onChange={(e) => handleChange("services", "cards", e.target.value, idx, "heading")}
              className="w-full border p-1 rounded mb-1"
              placeholder="Heading"
            />
            <textarea
              value={card.text}
              onChange={(e) => handleChange("services", "cards", e.target.value, idx, "text")}
              className="w-full border p-1 rounded"
              placeholder="Text"
            />
            {/* Save Button */}
            <button
              onClick={handleSave}
              className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
            >
              Save Changes
            </button>
          </div>
        ))}
      </div>

      {/* Products Section */}
      <div>
        <h2 className="text-lg font-bold mt-4">Products Section</h2>
        <input
          type="text"
          value={data.products.title}
          onChange={(e) => handleChange("products", "title", e.target.value)}
          className="w-full border p-2 rounded mb-2"
        />
        <input
          type="text"
          value={data.products.description}
          onChange={(e) => handleChange("products", "description", e.target.value)}
          className="w-full border p-2 rounded mb-2"
        />
        {/* Save Button */}
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
        >
          Save Changes
        </button>

        <h3 className="font-semibold mt-2">Products Data:</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[10px]">
          {data.products.productsData.map((prod, idx) => (
            <div key={idx} className="mb-2 border p-2 rounded">
              <img src={`${images[idx]}`} alt="products" />
              <input
                type="text"
                value={prod.title}
                onChange={(e) => handleChange("products", "productsData", e.target.value, idx, "title")}
                className="w-full border p-1 rounded mb-1"
                placeholder="Product Title"
              />
              <input
                type="text"
                value={prod.category}
                onChange={(e) => handleChange("products", "productsData", e.target.value, idx, "category")}
                className="w-full border p-1 rounded"
                placeholder="Category"
              />
              {/* Save Button */}
              <button
                onClick={handleSave}
                className="bg-blue-600 text-white px-4 py-2 rounded mt-1 w-full"
              >
                Save Changes
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
      >
        Save Changes
      </button>
    </div>
  );
};

export default EditHomeData;
