"use client";
//import useGet from "@/components/RestHooks/get";
import { useRouter } from "next/navigation";

const ListContribuyentes = ({ data }) => {
  const router = useRouter();

  return (
    <div className="container">
      <style>
        {`
                .shadow-on-hover:hover {
                box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2); /* Ajusta los valores según lo desees */
                }
            `}
      </style>

      <div
        className="card"
        style={{
          border: "0px solid black",
          width: "100%",
          height: "auto",
          margin: "2%",
        }}
      >
        <div
          className="col-12  card"
          style={{
            height: "auto",
            marginBottom: "3rem",
            backgroundColor: "#D6DBDF",
            padding: "1rem",
          }}
        >
          <h4 className="text-center">Listados de contribuyente</h4>
        </div>
        <div className="col-12 ">
          <div className="row">
            {data.map((c) => (
              <div
                key={c.id}
                className="col-12 col-md-3 col-lg-4 text-center mt-4"
                onClick={() => {
                  router.push(`/comprobante/${c.rncCedula}`);
                }}
              >
                <div
                  className="card shadow-on-hover"
                  style={{ cursor: "pointer", padding: "1rem" }}
                >
                  <div
                    className="card"
                    style={{
                      border: "0px solid black",
                      backgroundColor: "#fff",
                    }}
                  >
                    <div className="row">
                      <div className="text-center">CONTRIBUYENTE</div>
                    </div>
                  </div>

                  <hr />

                  <div
                    className="card"
                    style={{
                      border: "0px solid black",
                      backgroundColor: "#fff",
                    }}
                  >
                    <div className="row">
                      <div className="col-6">Nombre</div>
                      <div className="col-6">{c.nombre}</div>
                    </div>
                  </div>

                  <div
                    className="card"
                    style={{
                      border: "0px solid black",
                      backgroundColor: "#fff",
                    }}
                  >
                    <div className="row">
                      <div className="col-6">RNC/Cedula</div>
                      <div className="col-6">{c.rncCedula}</div>
                    </div>
                  </div>
                  <div
                    className="card"
                    style={{
                      border: "0px solid black",
                      marginTop: "1rem",
                      backgroundColor: "#fff",
                    }}
                  >
                    <div className="row">
                      <div className="col-6">Tipo</div>
                      <div className="col-6">{c.tipo}</div>
                    </div>
                  </div>
                  <div
                    className="card"
                    style={{
                      border: "0px solid black",
                      marginTop: "1rem",
                      backgroundColor: "#fff",
                    }}
                  >
                    <div className="row">
                      <div className="col-6">Estatus</div>
                      <div className="col-6">{c.estatus}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <hr />
          </div>
        </div>
      </div>
    </div>
  );
};
export default ListContribuyentes;
