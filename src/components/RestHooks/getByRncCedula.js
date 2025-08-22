import { useEffect, useState } from "react";
import { API_URL } from "../URL";
import axios from "axios";

const useGetByRncCedula = (endPointName, rncCedula) => {
  const [data, setData] = useState([]);
  const [mounted, setMounted] = useState(true);
  const [error, setError] = useState(null);

  const endPoint = endPointName;
  const apiUrl = API_URL;

  useEffect(() => {
    setMounted(true);
    if (!rncCedula) return;
    axios
      .get(`${apiUrl}${endPoint}${rncCedula}`)
      .then((response) => {
        console.log("Respuesta:", response.data);
        if (mounted) {
          setData(response.data);
        }
      })
      .catch((error) => {
        if (error.response && error.response.status === 404) {
          setError("Recurso no encontrado (404)");
        } else {
          setError("Error al cargar datos");
        }
        //console.error("Error al obtener datos:", error);
      });

    return () => {
      setMounted(false);
    };
  }, [endPoint, apiUrl]);

  return { data, error };
};

export default useGetByRncCedula;
