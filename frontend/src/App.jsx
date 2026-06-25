import { useState } from "react";
import axios from "axios";

const App = () => {
  const [file, setFile] = useState(null);
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!file) return alert("empty value not allowed");

      const formData = new FormData();
      formData.append("image", file);

      const res = await axios.post("http://localhost:3000/result", formData);
      setImage(res.data.imageULR);
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <h2 style={{ width: "100vw", height: "100vh" }}>loading image.......</h2>
    );
  }

  return (
    <main>
      <form onSubmit={handleFile}>
        <input onChange={(e) => setFile(e.target.files[0])} type="file" />
        <button type="submit">Upload Image</button>
      </form>

      {image && <img src={image} alt="image" width={600} height={400} />}
    </main>
  );
};

export default App;
