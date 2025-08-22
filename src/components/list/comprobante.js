"use client";
//import useGet from "@/components/RestHooks/get";
//import { useRouter } from "next/navigation";

const ListConprobantes = ({
  comprobante,
  error,
  contribuyente,
  totalItbis18,
}) => {
  //const router = useRouter();
  const { totalItbis } = totalItbis18;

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
          <h4 className="text-center">Listados de comprobantes</h4>
        </div>
        {contribuyente.map((c) => (
          <div
            key={c.id}
            className="col-12  card"
            style={{
              height: "auto",
              marginBottom: "3rem",
              backgroundColor: "#eaf0f4ff",
              width: "auto",
              padding: "1rem",
            }}
          >
            <div>
              <h4 className="text-center">Contribuyente</h4>
            </div>
            <div>
              <hr />
            </div>
            <div className="row">
              <h4 className="col-6 ">RNC/Cedula</h4>
              <h4 className="col-6">{c.rncCedula}</h4>
            </div>
            <div className="row">
              <h4 className="col-6 ">Nombre</h4>
              <h4 className="col-6 ">{c.nombre}</h4>
            </div>
            <div className="row">
              <h4 className="col-6 ">Tipo</h4>
              <h4 className="col-6 ">{c.tipo}</h4>
            </div>
            <div className="row">
              <h4 className="col-6 ">Estatus</h4>
              <h4 className="col-6 ">{c.estatus}</h4>
            </div>

            <div>
              <hr />
            </div>

            <div className="row">
              <h4 className="col-6 ">Total itbis</h4>
              <h4 className="col-6 ">{totalItbis}</h4>
            </div>
          </div>
        ))}

        {!error && (
          <div className="col-12 ">
            <div className="row">
              {comprobante.map((c) => (
                <div
                  key={c.id}
                  className="col-12 col-md-3 col-lg-4 text-center mt-4"
                >
                  <div
                    className="card shadow-on-hover"
                    style={{ padding: "1rem" }}
                  >
                    <div
                      className="card"
                      style={{
                        border: "0px solid black",
                        backgroundColor: "#fff",
                      }}
                    >
                      <div className="row">
                        <div className="text-center">COMPROBANTE</div>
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
                        <div className="col-6">NCF</div>
                        <div className="col-6">{c.ncf}</div>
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
                        <div className="col-6">Monto</div>
                        <div className="col-6">{c.monto}</div>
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
                        <div className="col-6">Itbis 18%</div>
                        <div className="col-6">{c.itbis18}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default ListConprobantes;
