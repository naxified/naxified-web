// Shapes the menu's glass objects off the main thread (about a second of arithmetic for all six), so the menu never
// stutters while they are made. Takes an object's index, answers with its meshes.
import { GLASS_OBJECTS } from "./objects";
import { meshSdf, type MeshData } from "./sdf";

export type MeshReply = { index: number; meshes: MeshData[] };

const scope = self as unknown as {
  onmessage: ((event: MessageEvent<number>) => void) | null;
  postMessage: (message: MeshReply, transfer: Transferable[]) => void;
};

scope.onmessage = ({ data: index }) => {
  const meshes = GLASS_OBJECTS[index]!.shapes.map(({ sdf, half, cell }) => meshSdf(sdf, half, cell));
  scope.postMessage(
    { index, meshes },
    meshes.flatMap((mesh) => [mesh.positions.buffer, mesh.normals.buffer, mesh.indices.buffer]),
  );
};
