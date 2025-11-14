"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { useSelector } from "react-redux"
import { baseURL } from "../../API/baseURL"
import Loader from "../components/Loader"

const Service10 = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState(null)
  const toggle = useSelector((state) => state.toggle.value)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${baseURL}/Service10`)
        setData(res.data)
      } catch (err) {
        console.error(err)
        alert("Error fetching data")
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  if (!data) return <Loader />

  const updateTitle = (newTitle) => {
    setData({ ...data, title: newTitle })
  }

  const updateHighlightedTitle = (index, newValue) => {
    const newHighlightedTitle = [...data.highlightedtitle]
    newHighlightedTitle[index] = newValue
    setData({ ...data, highlightedtitle: newHighlightedTitle })
  }

  const updateListItem = (index, newValue) => {
    const newList = [...data.list]
    newList[index] = newValue
    setData({ ...data, list: newList })
  }

  const addListItem = () => {
    setData({ ...data, list: [...data.list, ""] })
  }

  const removeListItem = (index) => {
    const newList = data.list.filter((_, i) => i !== index)
    setData({ ...data, list: newList })
  }

  // --- Save entire service ---
  const handleSave = async () => {
    setIsLoading(true)
    try {
      await axios.put(`${baseURL}/Service10`, data)
      alert("Service10 page updated successfully!")
    } catch (err) {
      console.error(err)
      alert("Error updating Service10 page.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      className={`${toggle === false ? "w-full" : "md:w-[80%] lg:w-[82%] xl:w-[85%] 2xl:w-[87%]"} duration-500 font-semibold ml-auto py-[20px] px-[30px] mt-[40px] p-6 space-y-3`}
    >
      {isLoading && <Loader />}

      <div className="space-y-2">
        <label className="block text-sm font-medium">Title</label>
        <input
          type="text"
          value={data.title || ""}
          onChange={(e) => updateTitle(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 text-base"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Highlighted Title</label>
        {data.highlightedtitle &&
          data.highlightedtitle.map((item, idx) => (
            <input
              key={idx}
              type="text"
              value={item || ""}
              onChange={(e) => updateHighlightedTitle(idx, e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-base"
            />
          ))}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">List Items</label>
        {data.list &&
          data.list.map((item, idx) => (
            <div key={idx} className="flex gap-2">
              <textarea
                value={item || ""}
                onChange={(e) => updateListItem(idx, e.target.value)}
                className="flex-1 border border-gray-300 rounded px-3 py-2 text-base min-h-12"
              />
              <button
                onClick={() => removeListItem(idx)}
                className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        <button onClick={addListItem} className="mt-2 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
          Add List Item
        </button>
      </div>

      <button
        onClick={handleSave}
        className="mt-6 px-6 py-3 bg-blue-500 text-white font-bold rounded hover:bg-blue-600"
      >
        Save Changes
      </button>
    </div>
  )
}

export default Service10
