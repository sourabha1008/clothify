import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { FiUploadCloud, FiX } from "react-icons/fi";

const AddToCart = () => {
  const [form, setForm] = useState({
    category: "",
    name: "",
    brand: "",
    price: "",
    description: "",
  });
  const [files, setFiles] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onDrop = useCallback(
    (acceptedFiles) => {
      if (files.length + acceptedFiles.length > 5) {
        alert("You can only upload up to 5 images.");
        return;
      }
      const newFiles = acceptedFiles.map((file) =>
        Object.assign(file, { preview: URL.createObjectURL(file) })
      );
      setFiles((prev) => [...prev, ...newFiles]);
    },
    [files]
  );

  const removeImage = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: true,
    maxFiles: 5,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (files.length === 0) {
      alert("Please upload at least one image.");
      return;
    }

    const formData = new FormData();
    files.forEach((file) => {
      formData.append("images", file);
    });

    Object.keys(form).forEach((key) => {
      formData.append(key, form[key]);
    });

    try {
      const response = await fetch("http://localhost:4000/AddToCart", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (response.ok) {
        alert(data.message || "✅ Product added successfully!");
        setForm({
          category: "",
          name: "",
          brand: "",
          price: "",
          description: "",
        });
        setFiles([]);
      } else {
        alert(data.message || "❌ Failed to add product");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("❌ Something went wrong.");
    }
  };
   

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-100 to-gray-200 py-10 px-4">
      <div className="backdrop-blur-lg bg-white/80 shadow-2xl rounded-3xl p-8 w-full max-w-2xl border border-gray-200">
        <h2 className="text-3xl font-semibold text-gray-800 text-center mb-8">
          🛒 Add New Product
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Select Category
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
              required
            >
              <option value="">Select</option>
              <option value="Tshart">Tshart</option>
              <option value="treadTshart">treadTshart</option>
              <option value="pants">pants</option>
               <option value="Treadpants">Treadpants</option>
                <option value="baggypants">baggypants</option>
                   <option value="Ads">Ads</option>
            </select>
          </div>

          {["name", "brand", "price", "description"].map((field) => (
            <div key={field}>
              <label className="block text-gray-700 font-medium mb-2 capitalize">
                {field === "description" ? "Description" : `Product ${field}`}
              </label>
              {field === "description" ? (
                <textarea
                  name={field}
                  value={form[field]}
                  onChange={handleChange}
                  placeholder="Write short description..."
                  rows="3"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                  required
                ></textarea>
              ) : (
                <input
                  type={field === "price" ? "number" : "text"}
                  name={field}
                  value={form[field]}
                  onChange={handleChange}
                  placeholder={`Enter product ${field}`}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              )}
            </div>
          ))}

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Product Images (Max 5)
            </label>
            <div
              {...getRootProps()}
              className={`rounded-xl border-2 border-dashed p-6 flex flex-col items-center justify-center text-center cursor-pointer transition backdrop-blur-md ${
                isDragActive
                  ? "border-blue-400 bg-blue-50"
                  : "border-gray-300 bg-white/60 hover:bg-gray-100"
              }`}
            >
              <input {...getInputProps()} />
              <FiUploadCloud className="text-4xl text-blue-500 mb-2" />
              {isDragActive ? (
                <p className="text-blue-500 font-medium">
                  Drop your images here...
                </p>
              ) : (
                <p className="text-gray-600">
                  Drag & drop or click to upload files
                </p>
              )}
              <p className="text-xs text-gray-400 mt-1">(JPG, PNG, Max 5 files)</p>
            </div>

            {files.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {files.map((file, index) => (
                  <div
                    key={index}
                    className="relative w-[70px] h-[70px] rounded-lg overflow-hidden border border-gray-300 shadow-sm group"
                  >
                    <img
                      src={file.preview}
                      alt="preview"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-1.5 -right-1.5 bg-white text-red-500 rounded-full p-0.5 shadow hover:bg-red-100 opacity-90"
                    >
                      <FiX size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="mt-6 w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold py-3 rounded-lg shadow-md hover:opacity-90 transition-all"
          >
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddToCart;
