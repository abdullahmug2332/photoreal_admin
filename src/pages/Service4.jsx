import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { baseURL } from "../../API/baseURL";
import Loader from "../components/Loader";

const Service4 = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const toggle = useSelector((state) => state.toggle.value);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${baseURL}/service4`);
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

  // --- Save ---
  const handleSave = async () => {
    setIsLoading(true);
    try {
      await axios.put(`${baseURL}/service4`, data);
      alert("Service4 page updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating Service4 page.");
    } finally {
      setIsLoading(false);
    }
  };

  // --- Section Helpers ---
  const updateSectionField = (secIdx, key, value) => {
    const newSections = [...data.sections];
    newSections[secIdx][key] = value;
    setData({ ...data, sections: newSections });
  };

  const addSection = () => {
    const newSection = { title: "", paragraphs: [], list: [], table: { thead: [], rows: [] }, note: "" };
    setData({ ...data, sections: [...data.sections, newSection] });
  };

  const removeSection = (secIdx) => {
    const newSections = [...data.sections];
    newSections.splice(secIdx, 1);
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

  // --- Table Helpers ---
  const updateTableHeader = (secIdx, idx, value) => {
    const newSections = [...data.sections];
    newSections[secIdx].table.thead[idx] = value;
    setData({ ...data, sections: newSections });
  };

  const addTableHeader = (secIdx) => {
    const newSections = [...data.sections];
    newSections[secIdx].table.thead.push("");
    setData({ ...data, sections: newSections });
  };

  const removeTableHeader = (secIdx, idx) => {
    const newSections = [...data.sections];
    newSections[secIdx].table.thead.splice(idx, 1);
    setData({ ...data, sections: newSections });
  };

  const updateTableRow = (secIdx, rowIdx, key, value) => {
    const newSections = [...data.sections];
    newSections[secIdx].table.rows[rowIdx][key] = value;
    setData({ ...data, sections: newSections });
  };

  const addTableRow = (secIdx) => {
    const newSections = [...data.sections];
    const newRow = {};
    newSections[secIdx].table.thead.forEach((head) => (newRow[head] = ""));
    newSections[secIdx].table.rows.push(newRow);
    setData({ ...data, sections: newSections });
  };

  const removeTableRow = (secIdx, rowIdx) => {
    const newSections = [...data.sections];
    newSections[secIdx].table.rows.splice(rowIdx, 1);
    setData({ ...data, sections: newSections });
  };

  return (
    <div className={`${toggle === false ? "w-full" : "md:w-[80%] lg:w-[82%] xl:w-[85%] 2xl:w-[87%]"} duration-500 font-semibold ml-auto py-[20px] px-[30px] mt-[40px] p-6 space-y-3`}>
      {isLoading && <Loader />}

      {/* Title */}
      <div>
        <h2 className="text-lg font-bold">Title</h2>
        <input type="text" value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} className="w-full border p-2 rounded mb-2" />
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-2">Save Changes</button>
      </div>

      {/* Highlighted Titles */}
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
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-2 ml-1">Save Changes</button>
      </div>

      {/* Paragraphs */}
      {data.paragraphs && (
        <div>
          <h2 className="text-lg font-bold mt-4">Paragraphs</h2>
          {data.paragraphs.map((para, idx) => (
            <div key={idx} className="flex gap-2 mb-1">
              <textarea value={para} onChange={(e) => setData({ ...data, paragraphs: data.paragraphs.map((p, i) => (i === idx ? e.target.value : p)) })} className="w-full border p-1 rounded" />
            </div>
          ))}
          <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-2">Save Changes</button>
        </div>
      )}

      {/* Sections */}
      <h2 className="text-lg font-bold mt-4">Sections</h2>
      {(data.sections || []).map((section, secIdx) => (
        <div key={secIdx} className="border p-2 rounded mb-4">
          {section.title !== undefined && (
            <input type="text" value={section.title} onChange={(e) => updateSectionField(secIdx, "title", e.target.value)} className="w-full border p-1 rounded mb-2" placeholder="Section Title" />
          )}

          {/* Paragraphs */}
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

          {/* List */}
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

          {/* Table */}
          {section.table && (
            <>
              <h4 className="font-semibold mt-2">Table</h4>
              {/* Table header */}
              <div className="flex gap-2 mb-2">
                {section.table.thead.map((head, idx) => (
                  <input key={idx} type="text" value={head} onChange={(e) => updateTableHeader(secIdx, idx, e.target.value)} className="border p-1 rounded w-full" placeholder={`Header ${idx + 1}`} />
                ))}
              </div>
              <button onClick={() => addTableHeader(secIdx)} className="bg-green-600 text-white px-4 py-2 rounded mb-2">Add Header</button>
              {/* Table rows */}
              {section.table.rows.map((row, rowIdx) => (
                <div key={rowIdx} className="flex gap-2 mb-1">
                  {section.table.thead.map((head, idx) => (
                    <input key={idx} type="text" value={row[head]} onChange={(e) => updateTableRow(secIdx, rowIdx, head, e.target.value)} className="border p-1 rounded w-full" />
                  ))}
                  <button onClick={() => removeTableRow(secIdx, rowIdx)} className="bg-red-500 text-white px-2 py-1 rounded">Remove Row</button>
                </div>
              ))}
              <button onClick={() => addTableRow(secIdx)} className="bg-green-600 text-white px-4 py-2 rounded mt-1">Add Row</button>

              {/* Note */}
              {section.note && (
                <div className="mt-2">
                  <textarea value={section.note} onChange={(e) => updateSectionField(secIdx, "note", e.target.value)} className="w-full border p-1 rounded" placeholder="Note" />
                </div>
              )}
            </>
          )}

          <div className="flex gap-2 mt-2">
            <button onClick={() => removeSection(secIdx)} className="bg-red-500 text-white px-4 py-2 rounded">Remove Section</button>
            <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded">Save Changes</button>
          </div>
        </div>
      ))}

      <button onClick={addSection} className="bg-blue-600 text-white px-4 py-2 rounded mt-2">Add Section</button>
      <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-4 w-full">Save All Changes</button>
    </div>
  );
};

export default Service4;
