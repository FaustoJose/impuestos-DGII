"use client";
import useGetAll from "../../components/RestHooks/getAll";
import ListContribuyentes from "../../components/list/contribuyente";

function Contribuyente() {
  const endPoint = "Contribuyentes/";
  const { data: datas } = useGetAll(endPoint);

  console.log("los datos de useGet", datas);

  return (
    <div>
      <ListContribuyentes data={datas} />
    </div>
  );
}

export default Contribuyente;
