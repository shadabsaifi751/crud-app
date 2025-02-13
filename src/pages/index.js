import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { AnimatePresence, motion } from "framer-motion";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export default function Home() {
  const [isData, setIsData] = useState([]);
  const [isProfile, setIsProfile] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
  });
  const [isModal, setIsModal] = useState(false);
  const [isEditId, setIsEditId] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  const handleOpen = (id) => {
    setIsModal(true);
    if (id !== undefined && id !== null) {
      setIsEdit(true);
      setIsEditId(id);
    } else {
      setIsEdit(false);
      setIsEditId(null);
    }
  };
  const handleClose = () => {
    setIsModal(false);
    setIsProfile({ name: "", email: "", phone: "", description: "" });
    setIsEdit(false);
    setIsEditId(null);
  };

  const handleChange = (e) => {
    let { name, value } = e.target;

    setIsProfile((prev) => ({ ...prev, [name]: value }));
  };
  console.log(isProfile);

  function UpdateHandle() {
    if (
      isProfile.name &&
      isProfile.email &&
      isProfile.phone &&
      isProfile.description
    ) {
      setIsData((prev) =>
        prev.map((val, key) =>
          key === isEditId ? { ...val, ...isProfile } : val
        )
      );

      handleClose();
    }
  }

  useEffect(() => {
    if (isEditId !== null && isEdit && Array.isArray(isData)) {
      const info = isData.find((_, key) => key === isEditId);
      if (info) {
        setIsProfile({ ...info });
      }
    }
  }, [isEditId, isEdit, isData]); // Added isData as a dependency

  function DeleteHandle(id) {
    setIsData((prev) => prev.filter((_, key) => key !== id));
  }

  const handleSubmit = () => {
    if (
      isProfile.name.trim() &&
      isProfile.email.trim() &&
      isProfile.phone.trim() &&
      isProfile.description.trim()
    ) {
      if (!isEdit) {
        setIsData((prev) => [...prev, { ...isProfile }]);
      } else {
        UpdateHandle();
      }
      handleClose();
    }
  };

  return (
    <div
      className={`px-20 mx-auto ${geistSans.variable} ${geistMono.variable}`}
    >
      <div className="flex items-center justify-between gap-10 p-10">
        <h1>CRUD APP</h1>
        <button onClick={() => handleOpen(null)}>Create Profile</button>
      </div>

      <ul>
        <li className="grid grid-cols-5 gap-5 bg-gray-500 p-2">
          <h5>Name</h5>
          <p>Email</p>
          <p>Contact</p>
          <p>Description</p>
        </li>
        {isData.length > 0 ? (
          isData.map((item, key) => (
            <li
              key={key}
              className="grid grid-cols-5 gap-5 group-even:bg-slate-100 p-2 text-white"
            >
              <h5>{item.name}</h5>
              <Link href="#">{item.email}</Link>
              <p>{item.phone}</p>
              <p>{item.description}</p>
              <div className="flex gap-2 items-center">
                <button onClick={() => handleOpen(key)}>Edit</button>
                <button onClick={() => DeleteHandle(key)}>Delete</button>
              </div>
            </li>
          ))
        ) : (
          <h5 className="text-center text-xl mt-10">No records found</h5>
        )}
      </ul>

      {isModal && (
        <AnimatePresence>
          <motion.div
            key="modal"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed right-0 top-0 h-screen w-96 bg-slate-500 flex flex-col gap-5 p-10 shadow-lg"
          >
            <button onClick={handleClose}>Close</button>

            <input
              type="text"
              name="name"
              placeholder="Enter Your Name"
              value={isProfile.name}
              className="p-2 rounded bg-black text-white"
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              value={isProfile.email}
              className="p-2 rounded bg-black text-white"
              onChange={handleChange}
            />
            <input
              type="number"
              name="phone"
              placeholder="Enter Your Number"
              value={isProfile.phone}
              className="p-2 rounded bg-black text-white"
              onChange={handleChange}
            />
            <textarea
              type="text"
              rows={5}
              name="description"
              placeholder="Enter Your Description"
              value={isProfile.description}
              className="p-2 rounded bg-black text-white"
              onChange={handleChange}
            />

            <button
              onClick={handleSubmit}
              className="p-2 rounded bg-black text-white"
            >
              {isEdit ? "Update" : "Submit"}
            </button>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
