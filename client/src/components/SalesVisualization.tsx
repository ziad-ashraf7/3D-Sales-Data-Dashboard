import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid, Text } from "@react-three/drei";
import type { SalesData } from "../types/sales";

interface Props {
  data: SalesData[];
}

export default function ThreeDChart({ data }: Props) {
  const barWidth = 0.5;
  const spacing = 1.5;
  const maxVal = Math.max(...data.flatMap(item => [item.q1_sales, item.q2_sales, item.q3_sales, item.q4_sales]));

  // Quarters for Z axis labels
  const quarters = ["Q1", "Q2", "Q3", "Q4"];

  return (
    <div className="h-[500px] bg-gray-200 rounded p-2">
      <Canvas camera={{ position: [10, 10, 20], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} />

        {/* Bars */}
        {data.map((item, index) => {
          const values = [item.q1_sales, item.q2_sales, item.q3_sales, item.q4_sales];
          return values.map((val, i) => (
            <mesh
              key={`${index}-${i}`}
              position={[index * spacing, val / 2, i * spacing]}
            >
              <boxGeometry args={[barWidth, val, barWidth]} />
              <meshStandardMaterial color={i === 3 ? "orange" : "skyblue"} />
            </mesh>
          ));
        })}

        {/* Grid box */}
        <Grid
          infiniteGrid={true}
          cellSize={1}
          sectionSize={5}
          fadeDistance={30}
          position={[(data.length - 1) * spacing / 2, 0, 1.5]}
          args={[spacing * (data.length - 1), spacing * 3]}
        />

        <Grid
          infiniteGrid={true}
          cellSize={1}
          sectionSize={5}
          fadeDistance={30}
          rotation={[Math.PI / 2, 0, 0]}
          position={[(data.length - 1) * spacing / 2, 3, 0]}
          args={[spacing * (data.length - 1), spacing * 3]}
        />

        {/* Labels for X axis (persons) */}
        {data.map((item, index) => (
          <Text
            key={`label-x-${index}`}
            position={[index * spacing, 0, -4]} // below floor grid on Z axis
            fontSize={0.3}
            rotation={[-Math.PI / 2, 0, 0]}
            anchorX="center"
            anchorY="top"
            color="black"
          >
            {item.product_name}
          </Text>
        ))}

        {/* Labels for Y axis (values) */}
        {Array.from({ length: Math.floor(maxVal) + 1 }, (_, i) => i).map((val) => (
          <Text
            key={`label-y-${val}`}
            position={[-1, val, -1]} // to the left and slightly in front
            fontSize={0.25}
            rotation={[0, 0, 0]}
            anchorX="right"
            anchorY="middle"
            color="black"
          >
            {val}
          </Text>
        ))}

        {/* Labels for Z axis (quarters) */}
        {quarters.map((q, i) => (
          <Text
            key={`label-z-${i}`}
            position={[-1, 0, i * spacing]} // to the left, at base level of bars
            fontSize={0.3}
            rotation={[0, Math.PI / 2, 0]}
            anchorX="center"
            anchorY="top"
            color="black"
          >
            {q}
          </Text>
        ))}

        <OrbitControls enableZoom enableRotate enablePan />
      </Canvas>
    </div>
  );
}
