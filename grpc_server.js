import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const packageDef = protoLoader.loadSync("geometry.proto", {});
const grpcObject = grpc.loadPackageDefinition(packageDef);
const geometryPackage = grpcObject.geometry;

function HitungPersegi(call, callback) {
  const s = call.request.sisi;
  callback(null, { luas: s * s });
}

function HitungPersegiPanjang(call, callback) {
  const { panjang, lebar } = call.request;
  callback(null, { luas: panjang * lebar });
}

function HitungSegitiga(call, callback) {
  const { alas, tinggi } = call.request;
  callback(null, { luas: 0.5 * alas * tinggi });
}

function HitungLingkaran(call, callback) {
  const { jari_jari } = call.request;
  callback(null, { luas: Math.PI * jari_jari * jari_jari });
}

const server = new grpc.Server();
server.addService(geometryPackage.GeometryService.service, {
  HitungPersegi,
  HitungPersegiPanjang,
  HitungSegitiga,
  HitungLingkaran,
});

server.bindAsync(
  "0.0.0.0:50051",
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log("gRPC Server berjalan di port 50051");
    server.start();
  }
);
