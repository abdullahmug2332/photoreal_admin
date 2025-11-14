import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { baseURL } from "../../API/baseURL";
import Loader from "../components/Loader";

const Service9 = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState(null);
    const toggle = useSelector((state) => state.toggle.value);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(`${baseURL}/service9`);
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

    // --- Update table cell ---
    const updateTableCell = (secIdx, rowIdx, key, value) => {
        const newData = { ...data };
        newData.sections[secIdx].table.tbody[rowIdx][key] = value;
        setData(newData);
    };

    // --- Add row to table ---
    const addTableRow = (secIdx) => {
        const newData = { ...data };
        const newRow = {};
        data.sections[secIdx].table.thead.forEach((head) => {
            newRow[head.toLowerCase()] = "";
        });
        newData.sections[secIdx].table.tbody.push(newRow);
        setData(newData);
    };

    // --- Remove row from table ---
    const removeTableRow = (secIdx, rowIdx) => {
        const newData = { ...data };
        newData.sections[secIdx].table.tbody.splice(rowIdx, 1);
        setData(newData);
    };

    // --- Save entire service ---
    const handleSave = async () => {
        setIsLoading(true);
        try {
            await axios.put(`${baseURL}/service9`, data);
            alert("Service9 page updated successfully!");
        } catch (err) {
            console.error(err);
            alert("Error updating Service9 page.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div
            className={`${toggle === false ? "w-full" : "md:w-[80%] lg:w-[82%] xl:w-[85%] 2xl:w-[87%]"} duration-500 font-semibold ml-auto py-[20px] px-[30px] mt-[40px] p-6 space-y-3`}
        >
            {isLoading && <Loader />}

            {/* Editable Title */}
            <div className="mb-4">
                <label className="font-bold mb-1 block">Title:</label>
                <input
                    type="text"
                    value={data.title}
                    onChange={(e) => setData({ ...data, title: e.target.value })}
                    className="w-full border p-2 rounded"
                />
            </div>

            {/* Highlighted titles */}
            <div className="mb-4">
                <label className="font-bold mb-1 block">Highlighted Titles:</label>
                {data.highlightedtitle.map((ht, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                        <input
                            type="text"
                            value={ht}
                            onChange={(e) => {
                                const newData = { ...data };
                                newData.highlightedtitle[idx] = e.target.value;
                                setData(newData);
                            }}
                            className="border p-1 rounded w-full"
                        />
                        <button
                            className="bg-red-500 text-white px-2 rounded"
                            onClick={() => {
                                const newData = { ...data };
                                newData.highlightedtitle.splice(idx, 1);
                                setData(newData);
                            }}
                        >
                            Remove
                        </button>
                    </div>
                ))}
                <button
                    className="bg-green-600 text-white px-4 py-2 rounded mt-1"
                    onClick={() => setData({ ...data, highlightedtitle: [...data.highlightedtitle, ""] })}
                >
                    Add Highlight
                </button>
                <button
                    onClick={handleSave}
                    className="bg-blue-600 text-white px-4 py-2 rounded mt-2 ml-1"
                >
                    Save Changes
                </button>
            </div>

            {/* Paragraphs */}
            {data.paragraphs.map((para, idx) => (
                <textarea
                    key={idx}
                    value={para}
                    onChange={(e) => {
                        const newData = { ...data };
                        newData.paragraphs[idx] = e.target.value;
                        setData(newData);
                    }}
                    className="w-full border p-2 rounded mb-2"
                />
            ))}

            {/* Lists */}
            {data.lists.map((list, listIdx) => (
                <div key={listIdx} className="mb-4 border p-2 rounded">
                    <label className="font-bold mb-1 block">List {listIdx + 1}:</label>
                    {list.map((item, idx) => (
                        <div key={idx} className="flex gap-2 mb-1">
                            <input
                                type="text"
                                value={item}
                                onChange={(e) => {
                                    const newData = { ...data };
                                    newData.lists[listIdx][idx] = e.target.value;
                                    setData(newData);
                                }}
                                className="w-full border p-1 rounded"
                            />
                            <button
                                className="bg-red-500 text-white px-2 rounded"
                                onClick={() => {
                                    const newData = { ...data };
                                    newData.lists[listIdx].splice(idx, 1);
                                    setData(newData);
                                }}
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                    <button
                        className="bg-green-600 text-white px-4 py-2 rounded mt-1"
                        onClick={() => {
                            const newData = { ...data };
                            newData.lists[listIdx].push("");
                            setData(newData);
                        }}
                    >
                        Add Item
                    </button>
                    <button
                        onClick={handleSave}
                        className="bg-blue-600 text-white px-4 py-2 rounded mt-2 ml-1"
                    >
                        Save Changes
                    </button>
                </div>
            ))}

            {/* Sections */}
            {data.sections.map((section, secIdx) => (
                <div key={secIdx} className="mb-6 border p-4 rounded">
                    {/* Paragraph section */}
                    {section.paragraph && (
                        <textarea
                            value={section.paragraph}
                            onChange={(e) => {
                                const newData = { ...data };
                                newData.sections[secIdx].paragraph = e.target.value;
                                setData(newData);
                            }}
                            className="w-full border p-2 rounded mb-2"
                        />
                    )}

                    {/* Table */}
                    {section.table && (
                        <div className="mt-2 overflow-x-auto">
                            <h3 className="font-bold mb-2">{section.title || "Table"}</h3>
                            <table className="border-collapse border w-full">
                                <thead>
                                    <tr>
                                        {section.table.thead.map((head, idx) => (
                                            <th key={idx} className="border px-2 py-1">{head}</th>
                                        ))}
                                        <th className="border px-2 py-1">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {section.table.tbody.map((row, rowIdx) => (
                                        <tr key={rowIdx}>
                                            {section.table.thead.map((head, colIdx) => {
                                                // Map the thead name to the JSON key
                                                let key = "";
                                                if (head === "Service type") key = "service";
                                                else if (head === "Price") key = "price";
                                                else if (head === "Time to do the work") key = "time";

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
                                className="bg-blue-600 text-white px-4 py-2 rounded mt-2 ml-1"
                            >
                                Save Changes
                            </button>
                        </div>
                    )}


                    {/* Note */}
                    {section.note && (
                        <textarea
                            value={section.note}
                            onChange={(e) => {
                                const newData = { ...data };
                                newData.sections[secIdx].note = e.target.value;
                                setData(newData);
                            }}
                            className="w-full border p-2 rounded mt-2"
                        />
                    )}
                    <button
                        onClick={handleSave}
                        className="bg-blue-600 text-white px-4 py-2 rounded mt-2 ml-1"
                    >
                        Save Changes
                    </button>



                </div>
            ))}
        </div>
    );
};

export default Service9;
