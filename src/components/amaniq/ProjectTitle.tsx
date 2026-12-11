import { ElasticMesh } from "./ElasticMesh";

/** Interactive 3D balloon-mesh title in expressive wavy ("m3wej") style. */
export function ProjectTitle() {
  return (
    <ElasticMesh
      text="AMANIQ"
      material="balloon"
      color="#3b5bff"
      inflate={1}
      stiffness={0.5}
      wobble={0.6}
      theme="light"
      className="text-6xl font-bold sm:text-7xl md:text-8xl"
      ariaLabel="AMANIQ"
    />
  );
}
