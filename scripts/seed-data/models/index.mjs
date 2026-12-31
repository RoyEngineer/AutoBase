import { MODELS_POWER_MOTOR } from './01-power-motor.mjs';
import { MODELS_SENSORS_PROCESS } from './02-sensors-process.mjs';
import { MODELS_ACTUATORS_CONTROL_SAFETY } from './03-actuators-control-safety.mjs';
import { MODELS_NETWORK_PANEL_ROBOT_TOOLS } from './04-network-panel-robot-tools.mjs';

export const SEED_CATALOG_MODELS = [
  ...MODELS_POWER_MOTOR,
  ...MODELS_SENSORS_PROCESS,
  ...MODELS_ACTUATORS_CONTROL_SAFETY,
  ...MODELS_NETWORK_PANEL_ROBOT_TOOLS,
];
