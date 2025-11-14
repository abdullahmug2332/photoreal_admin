import { useEffect, useState } from "react";
import axios from "axios";
import { baseURL } from "../../API/baseURL";
import Loader from "../components/Loader";

const Slider = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(`${baseURL}/slider`);
                setData(res.data.slider);
                console.log("Sliedr:",res.data.slider)
            } catch (err) {
                console.error(err);
                alert("Error fetching data");
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleSave = async () => {
        setIsLoading(true);
        try {
            const updatedData = {
                "slider":data
            }
            await axios.put(`${baseURL}/slider`, { newJson: updatedData });
            alert("Slider updated successfully!");
        } catch (err) {
            console.error(err);
            alert("Error updating data. Make sure your JSON is valid.");
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) return <Loader />;

    return (
        <>
            <p className="subheading mt-[20px]">Top Slider:</p>
            <input 
            type="text"
                value={data}
                onChange={(e) => setData(e.target.value)}
                className="w-full border p-2 rounded !mt-2"
            />

            <button
                onClick={handleSave}
                className="bg text-white px-4 py-2 rounded !mt-2"
            >
                Save
            </button>
        </>


    );
};

export default Slider;
