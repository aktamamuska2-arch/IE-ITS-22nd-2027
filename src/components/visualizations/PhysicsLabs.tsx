import type { ComponentType } from 'react';
import { KinematicsLab } from './physics/KinematicsLab';
import { NewtonLawLab } from './physics/NewtonLawLab';
import { EnergyLab } from './physics/EnergyLab';
import { FluidLab } from './physics/FluidLab';
import { RotationLab } from './physics/RotationLab';
import { WaveLab } from './physics/WaveLab';
import { HeatLab } from './physics/HeatLab';
import { ElectricCircuitLab } from './physics/ElectricCircuitLab';
import { ElectromagneticInductionLab } from './physics/ElectromagneticInductionLab';
import { MomentumLab } from './physics/MomentumLab';

export const PHYSICS_VIZ_REGISTRY: Record<string, ComponentType<{ initialMode?: string }>> = {
  phys_kinematics: KinematicsLab,
  phys_newton: NewtonLawLab,
  phys_energy: EnergyLab,
  phys_fluid: FluidLab,
  phys_torque: RotationLab,
  phys_wave: WaveLab,
  phys_heat: HeatLab,
  phys_circuit: ElectricCircuitLab,
  phys_induction: ElectromagneticInductionLab,
  phys_momentum: MomentumLab,
};

export function PhysicsVisualizer({
  vizType,
  initialMode,
}: {
  vizType: string;
  initialMode?: string;
}) {
  const Component = PHYSICS_VIZ_REGISTRY[vizType];
  if (!Component) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800">
        Visualisasi fisika tidak terdaftar untuk tipe{' '}
        <span className="font-mono">{vizType}</span>.
      </div>
    );
  }
  return <Component key={`${vizType}-${initialMode ?? 'default'}`} initialMode={initialMode} />;
}
