
import { useState } from "react";

import Bienvenida from "./pages/Bienvenida";
import Formulario from "./pages/Formulario";
import Selection from "./pages/Selection";
import ImagePage from "./pages/ImagePage";
import Results from "./pages/Results";
import Surprise from "./pages/Surprise";

function App() {
  const [currentPage, setCurrentPage] = useState("welcome");

  const [selectedDream, setSelectedDream] = useState("");
  const [selectedOption, setSelectedOption] = useState("");

  const [formData, setFormData] = useState({
    age: "",
    contributionTime: "",
    desiredAmount: "",
  });

  function handleFormContinue(newData) {
    setFormData(newData);
    setCurrentPage("selection");
  }

  function handleSelectionContinue(option) {
    setSelectedOption(option);
    setCurrentPage("image");
  }

  function handleImageContinue() {
    setCurrentPage("results");
  }

  function handleRestart() {
    setSelectedDream("");
    setSelectedOption("");

    setFormData({
      age: "",
      contributionTime: "",
      desiredAmount: "",
    });

    setCurrentPage("welcome");
  }

  const allData = {
    dream: selectedDream,
    ...formData,
    option: selectedOption,
  };

  return (
    <>
      {currentPage === "welcome" && (
        <Bienvenida
          onContinue={(dream) => {
            setSelectedDream(dream);
            setCurrentPage("form");
          }}
        />
      )}

      {currentPage === "form" && (
        <Formulario
          onBack={() => setCurrentPage("welcome")}
          onContinue={handleFormContinue}
          formData={formData}
        />
      )}

      {currentPage === "selection" && (
        <Selection
          onBack={() => setCurrentPage("form")}
          onContinue={handleSelectionContinue}
        />
      )}

      {currentPage === "image" && (
        <ImagePage
          onBack={() => setCurrentPage("selection")}
          onContinue={handleImageContinue}
        />
      )}

      {currentPage === "results" && (
        <Results
          data={allData}
          onBack={() => setCurrentPage("image")}
          onContinue={() => setCurrentPage("surprise")}
        />
      )}

      {currentPage === "surprise" && (
        <Surprise
          data={allData}
          onRestart={handleRestart}
        />
      )}
    </>
  );
}

export default App;
