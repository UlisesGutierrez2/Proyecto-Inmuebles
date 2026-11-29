const urlServidor =
  process.env.NODE_ENV === "production" ? "" : "http://localhost:4000";

const urlResourceArticulos = urlServidor + "/api/localidades";
//const urlResourceArticulosFamilias = urlServidor + "/api/articulosfamilias";
//const urlResourceArticulosJWT = urlServidor + "/api/jwt/articulos";

export const config = {
  urlServidor,
  urlResourceArticulos,
};
