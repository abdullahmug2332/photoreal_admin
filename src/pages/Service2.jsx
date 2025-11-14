import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { baseURL } from "../../API/baseURL";
import Loader from "../components/Loader";

const Service2 = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const toggle = useSelector((state) => state.toggle.value);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${baseURL}/service2`);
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
  const updateSectionField = (secIdx, key, value) => {
    const newSections = [...data.sections];
    newSections[secIdx][key] = value;
    setData({ ...data, sections: newSections });
  };

  const addSection = () => {
    const newSection = { list: [""] };
    setData({ ...data, sections: [...data.sections, newSection] });
  };

  const removeSection = (secIdx) => {
    const newSections = [...data.sections];
    newSections.splice(secIdx, 1);
    setData({ ...data, sections: newSections });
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

  // --- Descriptions Helpers ---
  const updateDescription = (idx, value) => {
    const newDescriptions = [...data.descriptions];
    newDescriptions[idx] = value;
    setData({ ...data, descriptions: newDescriptions });
  };

  const addDescription = () => {
    setData({ ...data, descriptions: [...data.descriptions, ""] });
  };

  const removeDescription = (idx) => {
    const newDescriptions = [...data.descriptions];
    newDescriptions.splice(idx, 1);
    setData({ ...data, descriptions: newDescriptions });
  };

  // --- Save ---
  const handleSave = async () => {
    setIsLoading(true);
    try {
      await axios.put(`${baseURL}/service2`, data);
      alert("Service2 page updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating Service2 page.");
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
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-2">Save Changes</button>
      </div>

      <div>
        <h2 className="text-lg font-bold mt-4">Highlighted Titles</h2>
        {(data.highlightedtitle || []).map((item, idx) => (
          <div key={idx} className="flex gap-2 mb-1">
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
        <button onClick={() => setData({ ...data, highlightedtitle: [...data.highlightedtitle, ""] })} className="bg-green-600 text-white px-4 py-2 rounded mt-1">Add Highlighted Title</button>
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded ml-1 mt-2">Save Changes</button>
      </div>

      <div>
        <h2 className="text-lg font-bold mt-4">Descriptions</h2>
        {(data.descriptions || []).map((desc, idx) => (
          <div key={idx} className="flex gap-2 mb-1">
            <textarea value={desc} onChange={(e) => updateDescription(idx, e.target.value)} className="w-full border p-2 rounded" />
            <button onClick={() => removeDescription(idx)} className="bg-red-500 text-white px-3 py-1 rounded">Remove</button>
          </div>
        ))}
        <button onClick={addDescription} className="bg-green-600 text-white px-4 py-2 rounded mt-1">Add Description</button>
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-2 ml-1">Save Changes</button>
      </div>

      <h2 className="text-lg font-bold mt-4">Sections</h2>
      {(data.sections || []).map((section, secIdx) => (
        <div key={secIdx} className="border p-2 rounded mb-4">
          {section.title !== undefined && (
            <div className="flex gap-2 mb-2">
              <input type="text" value={section.title} onChange={(e) => updateSectionField(secIdx, "title", e.target.value)} className="w-full border p-1 rounded" placeholder="Section Title" />
            </div>
          )}

          {section.list && (
            <>
              <h4 className="font-semibold mt-2">List</h4>
              {section.list.map((item, idx) => (
                <div key={idx} className="flex gap-2 mb-1">
                  <input type="text" value={item} onChange={(e) => updateListItem(secIdx, idx, e.target.value)} className="w-full border p-1 rounded" />
                  <button onClick={() => removeListItem(secIdx, idx)} className="bg-red-500 text-white px-2 py-1 rounded">Remove</button>
                </div>
              ))}
              <button onClick={() => addListItem(secIdx)} className="bg-green-600 text-white px-4 py-2 rounded mt-1">Add List Item</button>
            </>
          )}

          {section.paragraphs && (
            <>
              <h4 className="font-semibold mt-2">Paragraphs</h4>
              {section.paragraphs.map((para, idx) => (
                <div key={idx} className="flex gap-2 mb-1">
                  <textarea value={para} onChange={(e) => updateParagraph(secIdx, idx, e.target.value)} className="w-full border p-1 rounded" />
                  <button onClick={() => removeParagraph(secIdx, idx)} className="bg-red-500 text-white px-2 py-1 rounded">Remove</button>
                </div>
              ))}
              <button onClick={() => addParagraph(secIdx)} className="bg-green-600 text-white px-4 py-2 rounded mt-1">Add Paragraph</button>
            </>
          )}

          <div className="flex gap-2 mt-2">
            <button onClick={() => removeSection(secIdx)} className="bg-red-500 text-white px-4 py-2 rounded">Remove Section</button>
            <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded">Save Changes</button>
          </div>
        </div>
      ))}

      <button onClick={addSection} className="bg-blue-600 text-white px-4 py-2 rounded mt-2">Add Section</button>
    </div>
  );
};

export default Service2;
