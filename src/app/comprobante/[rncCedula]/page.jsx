"use client";
import useGetByRncCedula from "../../../components/RestHooks/getByRncCedula";
import ListCompobantes from "../../../components/list/comprobante";
import React from "react";
function Conprobante({ params }) {
  const { rncCedula } = React.use(params);

  console.log("prueba", rncCedula);
  const endPoint01 = "Contribuyentes/ByRncCedula/";
  const endPoint02 = "Contribuyentes/comprobantes/";
  const endPoint03 = "Contribuyentes/totalItbis/";
  const { data: contribuyente } = useGetByRncCedula(endPoint01, rncCedula);
  const { data: comprobante, error: error } = useGetByRncCedula(
    endPoint02,
    rncCedula
  );
  const { data: totalItbis18 } = useGetByRncCedula(endPoint03, rncCedula);

  console.log("los datos de useGet", comprobante);

  return (
    <div>
      <ListCompobantes
        contribuyente={contribuyente}
        comprobante={comprobante}
        error={error}
        totalItbis18={totalItbis18}
      />
    </div>
  );
}

export default Conprobante;
