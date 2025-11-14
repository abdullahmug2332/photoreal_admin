import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { baseURL } from "../../API/baseURL";
import Loader from "../components/Loader";

const Service1 = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const toggle = useSelector((state) => state.toggle.value);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${baseURL}/service1`);
        setData(res.data); // assuming only 1 JSON object in DB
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

  // --- Section Helpers ---
  const updateSection = (secIdx, key, value) => {
    const newSections = [...data.sections];
    newSections[secIdx][key] = value;
    setData({ ...data, sections: newSections });
  };

  const removeSection = (secIdx) => {
    const newSections = [...data.sections];
    newSections.splice(secIdx, 1);
    setData({ ...data, sections: newSections });
  };

  const addSection = () => {
    const newSection = {
      title: "",
      list: [""],
      paragraphs: [""],
      table: [],
    };
    setData({ ...data, sections: [...data.sections, newSection] });
  };

  // --- List Helpers ---
  const updateListItem = (secIdx, idx, value) => {
    const newSections = [...data.sections];
    newSections[secIdx].list = newSections[secIdx].list || [];
    newSections[secIdx].list[idx] = value;
    setData({ ...data, sections: newSections });
  };

  const addListItem = (secIdx) => {
    const newSections = [...data.sections];
    newSections[secIdx].list = newSections[secIdx].list || [];
    newSections[secIdx].list.push("");
    setData({ ...data, sections: newSections });
  };

  const removeListItem = (secIdx, idx) => {
    const newSections = [...data.sections];
    newSections[secIdx].list.splice(idx, 1);
    setData({ ...data, sections: newSections });
  };

  // --- Paragraph Helpers ---
  const updateParagraph = (secIdx, idx, value) => {
    const newSections = [...data.sections];
    newSections[secIdx].paragraphs = newSections[secIdx].paragraphs || [];
    newSections[secIdx].paragraphs[idx] = value;
    setData({ ...data, sections: newSections });
  };

  const addParagraph = (secIdx) => {
    const newSections = [...data.sections];
    newSections[secIdx].paragraphs = newSections[secIdx].paragraphs || [];
    newSections[secIdx].paragraphs.push("");
    setData({ ...data, sections: newSections });
  };

  const removeParagraph = (secIdx, idx) => {
    const newSections = [...data.sections];
    newSections[secIdx].paragraphs.splice(idx, 1);
    setData({ ...data, sections: newSections });
  };

  // --- Table Helpers ---
  const addTableRow = (secIdx) => {
    const newSections = [...data.sections];
    newSections[secIdx].table = newSections[secIdx].table || [];
    newSections[secIdx].table.push({
      country: "",
      passport: [""],
      visa: [""],
    });
    setData({ ...data, sections: newSections });
  };

  const removeTableRow = (secIdx, rowIdx) => {
    const newSections = [...data.sections];
    newSections[secIdx].table.splice(rowIdx, 1);
    setData({ ...data, sections: newSections });
  };

  const updateTableField = (secIdx, rowIdx, key, value) => {
    const newSections = [...data.sections];
    newSections[secIdx].table[rowIdx][key] = value;
    setData({ ...data, sections: newSections });
  };

  const updateTableArray = (secIdx, rowIdx, key, valIdx, value) => {
    const newSections = [...data.sections];
    newSections[secIdx].table[rowIdx][key] = newSections[secIdx].table[rowIdx][key] || [];
    newSections[secIdx].table[rowIdx][key][valIdx] = value;
    setData({ ...data, sections: newSections });
  };

  const addTableArrayItem = (secIdx, rowIdx, key) => {
    const newSections = [...data.sections];
    newSections[secIdx].table[rowIdx][key] = newSections[secIdx].table[rowIdx][key] || [];
    newSections[secIdx].table[rowIdx][key].push("");
    setData({ ...data, sections: newSections });
  };

  const removeTableArrayItem = (secIdx, rowIdx, key, valIdx) => {
    const newSections = [...data.sections];
    newSections[secIdx].table[rowIdx][key].splice(valIdx, 1);
    setData({ ...data, sections: newSections });
  };

  // --- Save ---
  const handleSave = async () => {
    setIsLoading(true);
    try {
      await axios.put(`${baseURL}/service1`, data);
      alert("Service1 page updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating Service1 page.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`${toggle === false ? "w-full" : "md:w-[80%] lg:w-[82%] xl:w-[85%] 2xl:w-[87%]"} duration-500 font-semibold ml-auto py-[20px] px-[30px] mt-[40px] p-6 space-y-3`}>
      {isLoading && <Loader />}

      <div>
        <h2 className="text-lg font-bold">Title</h2>
        <input type="text" value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} className="w-full border p-2 rounded mb-2" />
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-4 ">Save All Changes</button>

      </div>

      <div>
        <h2 className="text-lg font-bold mt-4">Highlighted Titles</h2>
        {(data.highlightedtitle || []).map((item, idx) => (
          <div key={idx} className="flex gap-2">
            <input type="text" value={item} onChange={(e) => {
              const newTitles = [...data.highlightedtitle];
              newTitles[idx] = e.target.value;
              setData({ ...data, highlightedtitle: newTitles });
            }} className="w-full border p-2 rounded" placeholder={`Highlighted Title ${idx + 1}`} />
            <button onClick={() => {
              const newTitles = [...data.highlightedtitle];
              newTitles.splice(idx, 1);
              setData({ ...data, highlightedtitle: newTitles });
            }} className="bg-red-500 text-white px-3 py-1 rounded">Remove</button>
          </div>
        ))}
        <button onClick={() => setData({ ...data, highlightedtitle: [...data.highlightedtitle, ""] })} className="bg-green-600 text-white px-4 py-2 rounded mt-2 mr-1">Add Highlighted Title</button>
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-4 ">Save All Changes</button>
      </div>

      <div>
        <h2 className="text-lg font-bold mt-4">Descriptions</h2>
        {["des1", "des2", "des3"].map((key) => (
          <div key={key} className="">
            <textarea value={data[key]} onChange={(e) => setData({ ...data, [key]: e.target.value })} className="w-full border p-1 rounded" placeholder={key.toUpperCase()} />
          </div>
        ))}
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded  ">Save All Changes</button>
      </div>

      <h2 className="text-lg font-bold mt-4">Sections</h2>
      {(data.sections || []).map((section, secIdx) => (
        <div key={secIdx} className="border p-2 rounded mb-4">
          <div className="flex justify-between items-center mb-2">
            <input type="text" value={section.title} onChange={(e) => updateSection(secIdx, "title", e.target.value)} className="w-full border p-1 rounded" placeholder="Section Title" />
            <button onClick={() => removeSection(secIdx)} className="bg-red-500 text-white px-2 py-1 ml-2 rounded">Remove Section</button>
          </div>

          <h4 className="font-semibold mt-2">List</h4>
          {(section.list || []).map((item, idx) => (
            <div key={idx} className="flex gap-2 mb-1">
              <input type="text" value={item} onChange={(e) => updateListItem(secIdx, idx, e.target.value)} className="w-full border p-1 rounded" />
              <button onClick={() => removeListItem(secIdx, idx)} className="bg-red-500 text-white px-2 py-1 rounded">Remove</button>
            </div>
          ))}
          <button onClick={() => addListItem(secIdx)} className="bg-green-600 text-white px-4 py-2 rounded mt-1">Add List Item</button>

          <h4 className="font-semibold mt-2">Paragraphs</h4>
          {(section.paragraphs || []).map((para, idx) => (
            <div key={idx} className="flex gap-2 mb-1">
              <textarea value={para} onChange={(e) => updateParagraph(secIdx, idx, e.target.value)} className="w-full border p-1 rounded" />
              <button onClick={() => removeParagraph(secIdx, idx)} className="bg-red-500 text-white px-2 py-1 rounded">Remove</button>
            </div>
          ))}
          <button onClick={() => addParagraph(secIdx)} className="bg-green-600 text-white px-4 py-2 rounded mt-1">Add Paragraph</button>

          <h4 className="font-semibold mt-2">Table</h4>
          {(section.table || []).map((row, rowIdx) => (
            <div key={rowIdx} className="border p-2 mb-2 rounded">
              <div className="flex gap-2 mb-1">
                <input type="text" value={row.country} onChange={(e) => updateTableField(secIdx, rowIdx, "country", e.target.value)} className="w-full border p-1 rounded" placeholder="Country" />
                <button onClick={() => removeTableRow(secIdx, rowIdx)} className="bg-red-500 text-white px-2 py-1 rounded">Remove Row</button>
              </div>

              <h5 className="font-semibold mt-1">Passport</h5>
              {(row.passport || []).map((val, valIdx) => (
                <div key={valIdx} className="flex gap-2 mb-1">
                  <input type="text" value={val} onChange={(e) => updateTableArray(secIdx, rowIdx, "passport", valIdx, e.target.value)} className="w-full border p-1 rounded" />
                  <button onClick={() => removeTableArrayItem(secIdx, rowIdx, "passport", valIdx)} className="bg-red-500 text-white px-2 py-1 rounded">Remove</button>
                </div>
              ))}
              <button onClick={() => addTableArrayItem(secIdx, rowIdx, "passport")} className="bg-green-600 text-white px-4 py-2 rounded mt-1">Add Passport Item</button>

              <h5 className="font-semibold mt-1">Visa</h5>
              {(row.visa || []).map((val, valIdx) => (
                <div key={valIdx} className="flex gap-2 mb-1">
                  <input type="text" value={val} onChange={(e) => updateTableArray(secIdx, rowIdx, "visa", valIdx, e.target.value)} className="w-full border p-1 rounded" />
                  <button onClick={() => removeTableArrayItem(secIdx, rowIdx, "visa", valIdx)} className="bg-red-500 text-white px-2 py-1 rounded">Remove</button>
                </div>
              ))}
              <button onClick={() => addTableArrayItem(secIdx, rowIdx, "visa")} className="bg-green-600 text-white px-4 py-2 rounded mt-1 mr-1">Add Visa Item</button>
              <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded  ">Save All Changes</button> 

            </div>
          ))}
          <button onClick={() => addTableRow(secIdx)} className="bg-blue-600 text-white px-4 py-2 rounded mt-2 mr-1">Add Table Row</button>
          <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded  ">Save All Changes</button>


        </div>
      ))}
      <button onClick={addSection} className="bg-blue-600 text-white px-4 py-2 rounded mt-2">Add Section</button>

      <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-4 w-full">Save All Changes</button>
    </div>
  );
};

export default Service1;
