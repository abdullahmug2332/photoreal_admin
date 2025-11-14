import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { baseURL } from "../../API/baseURL";
import Loader from "../components/Loader";

const Address = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const toggle = useSelector((state) => state.toggle.value);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${baseURL}/address`);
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

  // --- Highlighted Titles Helpers ---
  const addHighlightedTitle = () => {
    const newTitles = [...data.highlightedtitle, ""];
    setData({ ...data, highlightedtitle: newTitles });
  };

  const removeHighlightedTitle = (index) => {
    const newTitles = [...data.highlightedtitle];
    newTitles.splice(index, 1);
    setData({ ...data, highlightedtitle: newTitles });
  };

  // --- Card Section Helpers ---
  const addCardItem = (cardIndex) => {
    const newCards = [...data.cards];
    newCards[cardIndex].items.push({ text: "" });
    setData({ ...data, cards: newCards });
  };

  const removeCardItem = (cardIndex, itemIndex) => {
    const newCards = [...data.cards];
    newCards[cardIndex].items.splice(itemIndex, 1);
    setData({ ...data, cards: newCards });
  };

  const addCard = () => {
    setData({
      ...data,
      cards: [...data.cards, { heading: "", items: [{ text: "" }] }],
    });
  };

  const removeCard = (cardIndex) => {
    const newCards = [...data.cards];
    newCards.splice(cardIndex, 1);
    setData({ ...data, cards: newCards });
  };

  // --- Info Section Helpers ---
  const addParagraph = (infoKey) => {
    const newInfo = { ...data.info };
    newInfo[infoKey].paragraphs = newInfo[infoKey].paragraphs || [];
    newInfo[infoKey].paragraphs.push("");
    setData({ ...data, info: newInfo });
  };

  const removeParagraph = (infoKey, index) => {
    const newInfo = { ...data.info };
    newInfo[infoKey].paragraphs.splice(index, 1);
    setData({ ...data, info: newInfo });
  };

  const addListItem = (infoKey) => {
    const newInfo = { ...data.info };
    newInfo[infoKey].list = newInfo[infoKey].list || [];
    newInfo[infoKey].list.push("");
    setData({ ...data, info: newInfo });
  };

  const removeListItem = (infoKey, index) => {
    const newInfo = { ...data.info };
    newInfo[infoKey].list.splice(index, 1);
    setData({ ...data, info: newInfo });
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await axios.put(`${baseURL}/address`, data);
      alert("Address page updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating Address page.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={`${
        toggle === false
          ? "w-full"
          : "md:w-[80%] lg:w-[82%] xl:w-[85%] 2xl:w-[87%]"
      } duration-500 font-semibold ml-auto py-[20px] px-[30px] mt-[40px] p-6 space-y-6`}
    >
      {isLoading && <Loader />}

      {/* --- Top-Level Fields --- */}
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
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4 "
      >
        Save All Changes
      </button>
      </div>

      {/* --- Highlighted Titles Section --- */}
      <div>
        <h2 className="text-lg font-bold mt-4">Highlighted Titles</h2>
        {data.highlightedtitle &&
          data.highlightedtitle.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 mb-2">
              <input
                type="text"
                value={item}
                onChange={(e) => {
                  const newTitles = [...data.highlightedtitle];
                  newTitles[idx] = e.target.value;
                  setData({ ...data, highlightedtitle: newTitles });
                }}
                className="w-full border p-2 rounded"
                placeholder={`Highlighted Title ${idx + 1}`}
              />
              <button
                onClick={() => removeHighlightedTitle(idx)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          ))}
        <button
          onClick={addHighlightedTitle}
          className="bg-green-600 text-white px-4 py-2 rounded mt-2 mr-1"
        >
          Add Highlighted Title
        </button>
         <button
        onClick={handleSave}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4 "
      >
        Save All Changes
      </button>
      </div>

      {/* --- Cards Section --- */}
      <div>
        <h2 className="text-lg font-bold">Cards</h2>
        {data.cards.map((card, cardIdx) => (
          <div key={cardIdx} className="mb-4 border p-2 rounded">
            <div className="flex justify-between items-center mb-2">
              <input
                type="text"
                value={card.heading}
                onChange={(e) => {
                  const newCards = [...data.cards];
                  newCards[cardIdx].heading = e.target.value;
                  setData({ ...data, cards: newCards });
                }}
                className="w-full border p-1 rounded"
                placeholder="Card Heading"
              />
              <button
                onClick={() => removeCard(cardIdx)}
                className="bg-red-500 text-white px-2 py-1 ml-2 rounded"
              >
                Remove Card
              </button>
            </div>

            <h3 className="font-semibold mb-1">Items</h3>
            {card.items.map((item, itemIdx) => (
              <div key={itemIdx} className="flex items-center gap-2 mb-1">
                <input
                  type="text"
                  value={item.text}
                  onChange={(e) => {
                    const newCards = [...data.cards];
                    newCards[cardIdx].items[itemIdx].text = e.target.value;
                    setData({ ...data, cards: newCards });
                  }}
                  className="w-full border p-1 rounded"
                  placeholder="Item Text"
                />
                <button
                  onClick={() => removeCardItem(cardIdx, itemIdx)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              onClick={() => addCardItem(cardIdx)}
              className="bg-green-600 text-white px-4 py-2 rounded mt-2 mr-1 "
            >
              Add Item
            </button>
             <button
        onClick={handleSave}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4 "
      >
        Save All Changes
      </button>
          </div>
        ))}
        <button
          onClick={addCard}
          className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
        >
          Add New Card
        </button>
      </div>

      {/* --- Info Section --- */}
      <div>
        <h2 className="text-lg font-bold mt-4">Info Sections</h2>
        {Object.keys(data.info).map((infoKey) => {
          const section = data.info[infoKey];
          return (
            <div key={infoKey} className="mb-4 border p-2 rounded">
              <input
                type="text"
                value={section.heading}
                onChange={(e) => {
                  const newInfo = { ...data.info };
                  newInfo[infoKey].heading = e.target.value;
                  setData({ ...data, info: newInfo });
                }}
                className="w-full border p-1 rounded mb-2"
                placeholder="Section Heading"
              />

              {section.paragraphs &&
                section.paragraphs.map((para, idx) => (
                  <div key={idx} className="flex gap-2 mb-1">
                    <textarea
                      value={para}
                      onChange={(e) => {
                        const newInfo = { ...data.info };
                        newInfo[infoKey].paragraphs[idx] = e.target.value;
                        setData({ ...data, info: newInfo });
                      }}
                      className="w-full border p-1 rounded"
                      placeholder="Paragraph"
                    />
                    <button
                      onClick={() => removeParagraph(infoKey, idx)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Remove
                    </button>
                  </div>
                ))}

              {section.paragraphs && (
                <button
                  onClick={() => addParagraph(infoKey)}
                  className="bg-green-600 text-white px-4 py-2 rounded mt-1 mr-1"
                >
                  Add Paragraph
                </button>
              )}
              

              {section.list &&
                section.list.map((li, idx) => (
                  <div key={idx} className="flex gap-2 mb-1">
                    <input
                      type="text"
                      value={li}
                      onChange={(e) => {
                        const newInfo = { ...data.info };
                        newInfo[infoKey].list[idx] = e.target.value;
                        setData({ ...data, info: newInfo });
                      }}
                      className="w-full border p-1 rounded"
                      placeholder="List Item"
                    />
                    <button
                      onClick={() => removeListItem(infoKey, idx)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Remove
                    </button>
                  </div>
                ))}

              {section.list && (
                <button
                  onClick={() => addListItem(infoKey)}
                  className="bg-green-600 text-white px-4 py-2 rounded mt-1 mr-1"
                >
                  Add List Item
                </button>
              )}
               <button
        onClick={handleSave}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4 "
      >
        Save All Changes
      </button>
            </div>
          );
        })}
      </div>

      {/* --- Save Button --- */}
      <button
        onClick={handleSave}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4 w-full"
      >
        Save All Changes
      </button>
    </div>
  );
};

export default Address;
