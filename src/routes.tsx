import { BrowserRouter, Route, Routes } from "react-router-dom";
import Catalogue from "./pages/Catalogue";
import Favorites from "./pages/Favorites";
import SerieDetails from "./pages/SerieDetails";
import SignUp, { type FormDataType } from "./pages/SignUp";
import NotFound from "./pages/NotFound";
import PageDefault from "./pages/PageDefault";
import { useState } from "react";
import type { SerieType } from "./types/types";
import { seriesData } from "./data/series";
import ScrollToTop from "./components/ScrollToTop";

function AppRoutes() {
  const [series, setSeries] = useState<SerieType[]>(seriesData);

  const handleNewSerie = (serie: FormDataType) => {
    const alreadyExists = series.some(
      (existingSerie) =>
        existingSerie.name.toLowerCase().trim() ===
        serie.name.toLowerCase().trim(),
    );

    
    if (alreadyExists) {
      alert("Essa série já está cadastrada!"); 
    } else {
      alert("Série cadastrada! Veja o card na Home!")
    }

    const newSerie: SerieType = {
      ...serie,
      id:
        series.length > 0
          ? Math.max(...series.map((serie) => serie.id)) + 1
          : 1,
    };

    setSeries((prevSeries) => [...prevSeries, newSerie]);
  };

  const onDeleteSerie = (id: number) => {
    setSeries((prevSeries) => prevSeries.filter((serie) => serie.id !== id));
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<PageDefault />}>
          <Route
            path="/"
            element={
              <Catalogue series={series} onDeleteSerie={onDeleteSerie} />
            }
          />
          <Route path="/serie/:id" element={<SerieDetails series={series} />} />
          <Route
            path="/signup"
            element={<SignUp handleNewSerie={handleNewSerie} />}
          />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
