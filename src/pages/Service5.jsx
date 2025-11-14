import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { baseURL } from "../../API/baseURL";
import Loader from "../components/Loader";

const Service5 = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const toggle = useSelector((state) => state.toggle.value);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${baseURL}/service5`);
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

  // --- Section Helpers ---
  const updateSection = (secIdx, key, value) => {
    const newSections = [...data.sections];
    newSections[secIdx][key] = value;
    setData({ ...data, sections: newSections });
  };

  const addSection = () => {
    const newSection = { title: "", list: [], table: null, paragraphs: [] };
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
  const updateTableField = (secIdx, rowIdx, key, value) => {
    const newSections = [...data.sections];
    if (!newSections[secIdx].table) return;
    newSections[secIdx].table.rows[rowIdx][key] = value;
    setData({ ...data, sections: newSections });
  };

  const addTableRow = (secIdx) => {
    const newSections = [...data.sections];
    if (!newSections[secIdx].table) return;
    const emptyRow = Object.fromEntries(newSections[secIdx].table.thead.map((col) => [col, ""]));
    newSections[secIdx].table.rows.push(emptyRow);
    setData({ ...data, sections: newSections });
  };

  const removeTableRow = (secIdx, rowIdx) => {
    const newSections = [...data.sections];
    if (!newSections[secIdx].table) return;
    newSections[secIdx].table.rows.splice(rowIdx, 1);
    setData({ ...data, sections: newSections });
  };

  // --- Save ---
  const handleSave = async () => {
    setIsLoading(true);
    try {
      await axios.put(`${baseURL}/service5`, data);
      alert("Service5 page updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating Service5 page.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`${toggle === false ? "w-full" : "md:w-[80%] lg:w-[82%] xl:w-[85%] 2xl:w-[87%]"} duration-500 font-semibold ml-auto py-[20px] px-[30px] mt-[40px] p-6 space-y-3`}>
      {isLoading && <Loader />}

      {/* Title */}
      <div>
        <h2 className="text-lg font-bold">Title</h2>
        <input
          type="text"
          value={data.title}
          onChange={(e) => setData({ ...data, title: e.target.value })}
          className="w-full border p-2 rounded mb-2"
        />
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-2">Save Changes</button>
      </div>

      {/* Highlighted Titles */}
      <div>
        <h2 className="text-lg font-bold mt-4">Highlighted Titles</h2>
        {(data.highlightedtitle || []).map((item, idx) => (
          <div key={idx} className="flex gap-2 mb-1">
            <input
              type="text"
              value={item}
              onChange={(e) => {
                const newTitles = [...data.highlightedtitle];
                newTitles[idx] = e.target.value;
                setData({ ...data, highlightedtitle: newTitles });
              }}
              className="w-full border p-2 rounded"
            />
            <button
              onClick={() => {
                const newTitles = [...data.highlightedtitle];
                newTitles.splice(idx, 1);
                setData({ ...data, highlightedtitle: newTitles });
              }}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          onClick={() => setData({ ...data, highlightedtitle: [...data.highlightedtitle, ""] })}
          className="bg-green-600 text-white px-4 py-2 rounded mt-2"
        >
          Add Highlighted Title
        </button>
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-2 ml-1">Save Changes</button>
      </div>

      {/* Title2 */}
      <div>
        <h2 className="text-lg font-bold mt-4">Secondary Title</h2>
        <input
          type="text"
          value={data.title2}
          onChange={(e) => setData({ ...data, title2: e.target.value })}
          className="w-full border p-2 rounded mb-2"
        />
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-2">Save Changes</button>
      </div>

      {/* Paragraphs */}
      <div>
        <h2 className="text-lg font-bold mt-4">Paragraphs</h2>
        {(data.paragraphs || []).map((para, idx) => (
          <div key={idx} className="mb-2">
            <textarea
              value={para}
              onChange={(e) => {
                const newParas = [...data.paragraphs];
                newParas[idx] = e.target.value;
                setData({ ...data, paragraphs: newParas });
              }}
              className="w-full border p-1 rounded"
            />
          </div>
        ))}
        <button
          onClick={() => setData({ ...data, paragraphs: [...data.paragraphs, ""] })}
          className="bg-green-600 text-white px-4 py-2 rounded mt-2"
        >
          Add Paragraph
        </button>
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-2">Save Changes</button>
      </div>

      {/* Sections */}
      <h2 className="text-lg font-bold mt-4">Sections</h2>
      {(data.sections || []).map((section, secIdx) => (
        <div key={secIdx} className="border p-2 rounded mb-4">
          <input
            type="text"
            value={section.title || ""}
            onChange={(e) => updateSection(secIdx, "title", e.target.value)}
            className="w-full border p-1 rounded mb-2"
            placeholder="Section Title"
          />

          {/* Lists */}
          {(section.list || []).length > 0 && (
            <div>
              <h4 className="font-semibold mt-2">List</h4>
              {(section.list || []).map((item, idx) => (
                <div key={idx} className="flex gap-2 mb-1">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => updateListItem(secIdx, idx, e.target.value)}
                    className="w-full border p-1 rounded"
                  />
                  <button
                    onClick={() => removeListItem(secIdx, idx)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                onClick={() => addListItem(secIdx)}
                className="bg-green-600 text-white px-4 py-2 rounded mt-1"
              >
                Add List Item
              </button>
            </div>
          )}

          {/* Table */}
          {section.table && (
            <div className="mt-2">
              <h4 className="font-semibold mt-2">Table</h4>
              <div className="overflow-x-auto">
                <table className="border-collapse border border-gray-400 w-full text-sm">
                  <thead>
                    <tr>
                      {section.table.thead.map((col, idx) => (
                        <th key={idx} className="border border-gray-400 px-2 py-1">{col}</th>
                      ))}
                      <th className="border border-gray-400 px-2 py-1">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, rowIdx) => (
                      <tr key={rowIdx}>
                        {section.table.thead.map((col, colIdx) => (
                          <td key={colIdx} className="border border-gray-400 px-2 py-1">
                            <input
                              type="text"
                              value={row[col]}
                              onChange={(e) => updateTableField(secIdx, rowIdx, col, e.target.value)}
                              className="w-full border p-1 rounded"
                            />
                          </td>
                        ))}
                        <td className="border border-gray-400 px-2 py-1">
                          <button
                            onClick={() => removeTableRow(secIdx, rowIdx)}
                            className="bg-red-500 text-white px-2 py-1 rounded"
                          >
                            Remove Row
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button
                onClick={() => addTableRow(secIdx)}
                className="bg-green-600 text-white px-4 py-2 rounded mt-1"
              >
                Add Table Row
              </button>
            </div>
          )}

          {/* Paragraphs inside section */}
          {(section.paragraphs || []).length > 0 && (
            <div>
              <h4 className="font-semibold mt-2">Paragraphs</h4>
              {(section.paragraphs || []).map((para, idx) => (
                <div key={idx} className="mb-1">
                  <textarea
                    value={para}
                    onChange={(e) => updateParagraph(secIdx, idx, e.target.value)}
                    className="w-full border p-1 rounded"
                  />
                </div>
              ))}
              <button
                onClick={() => addParagraph(secIdx)}
                className="bg-green-600 text-white px-4 py-2 rounded mt-1"
              >
                Add Paragraph
              </button>
            </div>
          )}

          <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-2">
            Save Changes
          </button>
        </div>
      ))}

      <button onClick={addSection} className="bg-blue-600 text-white px-4 py-2 rounded mt-2">
        Add Section
      </button>

     
    </div>
  );
};

export default Service5;
