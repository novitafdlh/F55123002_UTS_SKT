import { parentPort } from "worker_threads";
import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const packageDef = protoLoader.loadSync("geometry.proto", {});
const grpcObject = grpc.loadPackageDefinition(packageDef);
const geometryPackage = grpcObject.geometry;

const client = new geometryPackage.GeometryService(
  "localhost:50051",
  grpc.credentials.createInsecure()
);

parentPort.on("message", (data) => {
  const { bentuk, params } = data;

  switch (bentuk) {
    case "persegi":
      client.HitungPersegi({ sisi: params.sisi }, (err, res) => {
        parentPort.postMessage(res);
      });
      break;

    case "persegi panjang":
      client.HitungPersegiPanjang(params, (err, res) => {
        parentPort.postMessage(res);
      });
      break;

    case "segitiga":
      client.HitungSegitiga(params, (err, res) => {
        parentPort.postMessage(res);
      });
      break;

    case "lingkaran":
      client.HitungLingkaran(params, (err, res) => {
        parentPort.postMessage(res);
      });
      break;

    default:
      parentPort.postMessage({ error: "Bentuk tidak dikenali" });
  }
});
