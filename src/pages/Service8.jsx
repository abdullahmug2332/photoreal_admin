import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { baseURL } from "../../API/baseURL";
import Loader from "../components/Loader";

const Service8 = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState(null);
    const toggle = useSelector((state) => state.toggle.value);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(`${baseURL}/service8`);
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

    // --- Update helpers ---
    const updateSection = (secIdx, key, value) => {
        const newSections = [...data.sections];
        newSections[secIdx][key] = value;
        setData({ ...data, sections: newSections });
    };

    const updateParagraph = (secIdx, idx, value) => {
        const newSections = [...data.sections];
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

    const updateTableCell = (secIdx, rowIdx, key, value) => {
        const newSections = [...data.sections];
        newSections[secIdx].table.tbody[rowIdx][key] = value;
        setData({ ...data, sections: newSections });
    };

    const addTableRow = (secIdx) => {
        const newSections = [...data.sections];
        const newRow = {};
        data.sections[secIdx].table.thead.forEach((head) => {
            newRow[head] = "";
        });
        newSections[secIdx].table.tbody.push(newRow);
        setData({ ...data, sections: newSections });
    };

    const removeTableRow = (secIdx, rowIdx) => {
        const newSections = [...data.sections];
        newSections[secIdx].table.tbody.splice(rowIdx, 1);
        setData({ ...data, sections: newSections });
    };

    const handleSave = async () => {
        setIsLoading(true);
        try {
            await axios.put(`${baseURL}/service8`, data);
            alert("Service8 page updated successfully!");
        } catch (err) {
            console.error(err);
            alert("Error updating Service8 page.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div
            className={`${toggle === false ? "w-full" : "md:w-[80%] lg:w-[82%] xl:w-[85%] 2xl:w-[87%]"} 
      duration-500 font-semibold ml-auto py-[20px] px-[30px] mt-[40px] p-6 space-y-3`}
        >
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
                <button
                    onClick={handleSave}
                    className="bg-blue-600 text-white px-4 py-2 rounded ml-1 mt-4"
                >
                    Save All Changes
                </button>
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
                    className="bg-green-600 text-white px-4 py-2 rounded mt-1"
                >
                    Add Highlighted Title
                </button>
                <button
                    onClick={handleSave}
                    className="bg-blue-600 text-white px-4 py-2 rounded ml-1 mt-4"
                >
                    Save All Changes
                </button>
            </div>

            {/* Paragraphs */}
            <div className="mt-4">
                <h2 className="text-lg font-bold">Paragraphs</h2>
                {(data.paragraphs || []).map((para, idx) => (
                    <div key={idx} className="flex gap-2 mb-1">
                        <textarea
                            value={para}
                            onChange={(e) => {
                                const newParagraphs = [...data.paragraphs];
                                newParagraphs[idx] = e.target.value;
                                setData({ ...data, paragraphs: newParagraphs });
                            }}
                            className="w-full border p-2 rounded"
                        />
                        <button
                            onClick={() => {
                                const newParagraphs = [...data.paragraphs];
                                newParagraphs.splice(idx, 1);
                                setData({ ...data, paragraphs: newParagraphs });
                            }}
                            className="bg-red-500 text-white px-3 py-1 rounded"
                        >
                            Remove
                        </button>
                    </div>
                ))}
                <button
                    onClick={() => setData({ ...data, paragraphs: [...(data.paragraphs || []), ""] })}
                    className="bg-green-600 text-white px-4 py-2 rounded mt-1"
                >
                    Add Paragraph
                </button>
                <button
                    onClick={handleSave}
                    className="bg-blue-600 text-white px-4 py-2 rounded ml-1 mt-4"
                >
                    Save All Changes
                </button>
            </div>

            {/* List */}
            <div className="mt-4">
                <h2 className="text-lg font-bold">List Items</h2>
                {(data.list || []).map((item, idx) => (
                    <div key={idx} className="flex gap-2 mb-1">
                        <input
                            type="text"
                            value={item}
                            onChange={(e) => {
                                const newList = [...data.list];
                                newList[idx] = e.target.value;
                                setData({ ...data, list: newList });
                            }}
                            className="w-full border p-2 rounded"
                        />
                        <button
                            onClick={() => {
                                const newList = [...data.list];
                                newList.splice(idx, 1);
                                setData({ ...data, list: newList });
                            }}
                            className="bg-red-500 text-white px-3 py-1 rounded"
                        >
                            Remove
                        </button>
                    </div>
                ))}
                <button
                    onClick={() => setData({ ...data, list: [...(data.list || []), ""] })}
                    className="bg-green-600 text-white px-4 py-2 rounded mt-1"
                >
                    Add List Item
                </button>
                <button
                    onClick={handleSave}
                    className="bg-blue-600 text-white px-4 py-2 rounded ml-1 mt-4"
                >
                    Save All Changes
                </button>
            </div>

            {/* Note */}
            {data.note && (
                <div className="mt-4">
                    <h2 className="text-lg font-bold">Note</h2>
                    <textarea
                        value={data.note}
                        onChange={(e) => setData({ ...data, note: e.target.value })}
                        className="w-full border p-2 rounded"
                    />
                </div>
            )}

            {/* Sections */}
            <h2 className="text-lg font-bold mt-4">Sections</h2>
            {(data.sections || []).map((section, secIdx) => (
                <div key={secIdx} className="border p-2 rounded mb-4">
                    {/* Section Title */}
                    {section.title && (
                        <input
                            type="text"
                            value={section.title}
                            onChange={(e) => updateSection(secIdx, "title", e.target.value)}
                            className="w-full border p-1 rounded mb-2"
                        />
                    )}

                    {/* Paragraphs */}
                    {(section.paragraphs || []).map((para, idx) => (
                        <div key={idx} className="flex gap-2 mb-1">
                            <textarea
                                value={para}
                                onChange={(e) => updateParagraph(secIdx, idx, e.target.value)}
                                className="w-full border p-1 rounded"
                            />
                            <button
                                onClick={() => removeParagraph(secIdx, idx)}
                                className="bg-red-500 text-white px-2 py-1 rounded"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                    <button
                        onClick={() => addParagraph(secIdx)}
                        className="bg-green-600 text-white px-4 py-2 rounded mt-1"
                    >
                        Add Paragraph
                    </button>
                    <button
                        onClick={handleSave}
                        className="bg-blue-600 text-white px-4 py-2 rounded ml-1 mt-4"
                    >
                        Save All Changes
                    </button>

                    {/* Table */}
                    {section.table && (
                        <div className="mt-2 overflow-x-auto">
                            <h3 className="font-bold mb-2">{section.title}</h3>
                            <table className="border-collapse border w-full">
                                <thead>
                                    <tr>
                                        {section.table.thead.map((head, idx) => (
                                            <th key={idx} className="border px-2 py-1 bg-gray-100">
                                                {head}
                                            </th>
                                        ))}
                                        <th className="border px-2 py-1 bg-gray-100">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {section.table.tbody.map((row, rowIdx) => (
                                        <tr key={rowIdx}>
                                            {section.table.thead.map((head, colIdx) => {
                                                // Map thead titles to JSON keys
                                                let key;
                                                switch (head) {
                                                    case "Tape or film type":
                                                        key = "type";
                                                        break;
                                                    case "Price to convert tape into CD / DVD":
                                                        key = "cd";
                                                        break;
                                                    case "Price to convert tape into digital video/audio onto a USB flash drive (MP4 or MP3 format)":
                                                        key = "usb";
                                                        break;
                                                    case "Timeframe":
                                                        key = "time";
                                                        break;
                                                    default:
                                                        key = "";
                                                }

                                                return (
                                                    <td key={colIdx} className="border px-2 py-1">
                                                        <input
                                                            type="text"
                                                            value={row[key]}
                                                            onChange={(e) =>
                                                                updateTableCell(secIdx, rowIdx, key, e.target.value)
                                                            }
                                                            className="w-full border p-1 rounded"
                                                        />
                                                    </td>
                                                );
                                            })}
                                            <td className="border px-2 py-1 text-center">
                                                <button
                                                    onClick={() => removeTableRow(secIdx, rowIdx)}
                                                    className="bg-red-500 text-white px-2 py-1 rounded"
                                                >
                                                    Remove
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <button
                                onClick={() => addTableRow(secIdx)}
                                className="bg-green-600 text-white px-4 py-2 rounded mt-2"
                            >
                                Add Row
                            </button>
                            <button
                                onClick={handleSave}
                                className="bg-blue-600 text-white px-4 py-2 rounded ml-1 mt-4"
                            >
                                Save All Changes
                            </button>
                        </div>
                    )}

                </div>
            ))}



        </div>
    );
};

export default Service8;
