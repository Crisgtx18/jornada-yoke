import { useState } from "react";

import Welcome from "./pages/Welcome";
import Form from "./pages/Form";
import Selection from "./pages/Selection";
import ImagePage from "./pages/ImagePage";
import Results from "./pages/Results";
import Surprise from "./pages/Surprise";

const STORAGE_KEY = "jornada-yoke-plan";

const initialFormData = {
  name: "",
  age: "",
  contributionTime: "",
  monthlySalary: "",
  desiredAmount: "",
};

function loadSavedData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function App() {
  const saved = loadSavedData();

  const [currentPage, setCurrentPage] = useState("welcome");
  const [selectedDream, setSelectedDream] = useState(saved?.dream || "");
  const [selectedOption, setSelectedOption] = useState(saved?.option || "");
  const [riskProfile, setRiskProfile] = useState(saved?.riskProfile || "");
  const [formData, setFormData] = useState({
    ...initialFormData,
    ...(saved
      ? {
          name: saved.name || "",
          age: saved.age || "",
          contributionTime: saved.contributionTime || "",
          monthlySalary: saved.monthlySalary || "",
          desiredAmount: saved.desiredAmount || "",
        }
      : {}),
  });

  function persist(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage errors (private mode, quota, etc.)
    }
  }

  function handleFormContinue(newData) {
    const next = { ...formData, ...newData };
    setFormData(next);
    persist({ dream: selectedDream, option: selectedOption, riskProfile, ...next });
    setCurrentPage("selection");
  }

  function handleSelectionContinue({ option, risk }) {
    setSelectedOption(option);
    setRiskProfile(risk);
    persist({ dream: selectedDream, option, riskProfile: risk, ...formData });
    setCurrentPage("image");
  }

  function handleImageContinue() {
    setCurrentPage("results");
  }

  function handleRestart() {
    setSelectedDream("");
    setSelectedOption("");
    setRiskProfile("");
    setFormData(initialFormData);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setCurrentPage("welcome");
  }

  const allData = {
    dream: selectedDream,
    ...formData,
    option: selectedOption,
    riskProfile,
  };

  return (
    <>
      {currentPage === "welcome" && (
        <Welcome
          selectedDream={selectedDream}
          onContinue={(dream) => {
            setSelectedDream(dream);
            persist({ ...allData, dream });
            setCurrentPage("form");
          }}
        />
      )}

      {currentPage === "form" && (
        <Form
          onBack={() => setCurrentPage("welcome")}
          onContinue={handleFormContinue}
          formData={formData}
          dream={selectedDream}
        />
      )}

      {currentPage === "selection" && (
        <Selection
          onBack={() => setCurrentPage("form")}
          onContinue={handleSelectionContinue}
          initialOption={selectedOption}
          initialRisk={riskProfile}
        />
      )}

      {currentPage === "image" && (
        <ImagePage
          onBack={() => setCurrentPage("selection")}
          onContinue={handleImageContinue}
          name={formData.name}
        />
      )}

      {currentPage === "results" && (
        <Results
          data={allData}
          onBack={() => setCurrentPage("selection")}
          onContinue={() => setCurrentPage("surprise")}
        />
      )}

      {currentPage === "surprise" && (
        <Surprise data={allData} onRestart={handleRestart} />
      )}
    </>
  );
}

export default App;
