import { useState } from "react";
import type { SerieType } from "../../types/types";
import styles from "./SignUp.module.css";
import Title from "../../components/Title";

export type FormDataType = Omit<SerieType, "id">;

type FormProps = {
  handleNewSerie: (serie: FormDataType) => void;
};

export default function SignUp({ handleNewSerie }: FormProps) {
  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    image: "",
    description: "",
    genre: "",
    year: new Date().getFullYear(),
    creator: "",
    rating: 0,
  });

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: name === "year" || name === "rating" ? Number(value) : value,
    }));
  };

  const clearForm = () => {
    setFormData({
      name: "",
      image: "",
      description: "",
      genre: "",
      year: new Date().getFullYear(),
      creator: "",
      rating: 0,
    });
  };

  const handleSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleNewSerie(formData);
    clearForm();
  };

  return (
    <>
      <Title>
        <h1>Cadastre uma nova série</h1>
      </Title>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.input}>
          <label htmlFor="name">Título da Série</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Digite o nome da série"
            value={formData.name}
            onChange={(event) => handleInputChange(event)}
            required
          />
          <label htmlFor="image">Imagem de Capa</label>
          <input
            type="text"
            id="image"
            name="image"
            placeholder="Cole aqui a URL da imagem"
            value={formData.image}
            onChange={(event) => handleInputChange(event)}
            required
          />
          <label htmlFor="description">Descrição da Série</label>
          <textarea
            id="description"
            name="description"
            placeholder="Descreva a sinopse da série"
            value={formData.description}
            onChange={handleInputChange}
            required
          />
          <label htmlFor="genre">Gênero da Série</label>
          <input
            type="text"
            id="genre"
            name="genre"
            placeholder="Digite o gênero da série"
            value={formData.genre}
            onChange={(event) => handleInputChange(event)}
            required
          />
          <label htmlFor="year">Ano de Lançamento</label>
          <input
            type="number"
            id="year"
            name="year"
            placeholder="Digite o ano de lançamento da série"
            value={formData.year}
            onChange={(event) => handleInputChange(event)}
            required
          />
          <label htmlFor="creator">Criador da Série</label>
          <input
            type="text"
            id="creator"
            name="creator"
            placeholder="Digite o nome do criador da série"
            value={formData.creator}
            onChange={(event) => handleInputChange(event)}
            required
          />
          <label htmlFor="rating">Avaliação</label>
          <input
            type="number"
            id="rating"
            name="rating"
            placeholder="Digite a nota de avalição da série"
            value={formData.rating}
            onChange={(event) => handleInputChange(event)}
            min="0"
            max="10"
            step="0.1"
            required
          />
        </div>
        <button type="submit">Cadastrar Série</button>
      </form>
    </>
  );
}
