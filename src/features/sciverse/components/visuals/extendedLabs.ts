import type { ComponentType } from 'react';

import { P33EnergyLadderLab } from './P33EnergyLadderLab';
import { C33NutrientCycleLab } from './C33NutrientCycleLab';
import { B33EcosystemServicesLab } from './B33EcosystemServicesLab';
import { P34IrrigationLab } from './P34IrrigationLab';
import { C34FertilizerLab } from './C34FertilizerLab';
import { B34FarmTeamLab } from './B34FarmTeamLab';
import { P35SortingMachineLab } from './P35SortingMachineLab';
import { C35MeltRemakeLab } from './C35MeltRemakeLab';
import { B35CompostCrewLab } from './B35CompostCrewLab';
import { P36FilterLab } from './P36FilterLab';
import { C36ChlorineLab } from './C36ChlorineLab';
import { B36WaterDetectiveLab } from './B36WaterDetectiveLab';
import { P37PumpedHydroLab } from './P37PumpedHydroLab';
import { C37BatteryLab } from './C37BatteryLab';
import { B37BodyBatteryLab } from './B37BodyBatteryLab';
import { P38FeedbackLoopLab } from './P38FeedbackLoopLab';
import { C38PhotoresistorLab } from './C38PhotoresistorLab';
import { B38NatureRobotsLab } from './B38NatureRobotsLab';
import { P39LogicGateLab } from './P39LogicGateLab';
import { C39SemiconductorLab } from './C39SemiconductorLab';
import { B39NeuronLab } from './B39NeuronLab';
import { P40MeasurementLab } from './P40MeasurementLab';
import { C40FairTestLab } from './C40FairTestLab';
import { B40EvidenceLab } from './B40EvidenceLab';
import { P41ProbabilityLab } from './P41ProbabilityLab';
import { C41CollisionLab } from './C41CollisionLab';
import { B41InheritanceLab } from './B41InheritanceLab';
import { P42FollowThroughLab } from './P42FollowThroughLab';
import { C42HydrationLab } from './C42HydrationLab';
import { B42RecoveryLab } from './B42RecoveryLab';
import { P43ImpactLab } from './P43ImpactLab';
import { C43FoamLab } from './C43FoamLab';
import { B43AccessLab } from './B43AccessLab';
import { P44MaterialTestLab } from './P44MaterialTestLab';
import { C44ArrangementLab } from './C44ArrangementLab';
import { B44LayeredLab } from './B44LayeredLab';
import { P45DistanceLab } from './P45DistanceLab';
import { C45AbsorberLab } from './C45AbsorberLab';
import { B45HairCellLab } from './B45HairCellLab';
import { P46LightMixLab } from './P46LightMixLab';
import { C46FadingLab } from './C46FadingLab';
import { B46ConeCellLab } from './B46ConeCellLab';
import { P47TerritoryLab } from './P47TerritoryLab';
import { C47ScentLab } from './C47ScentLab';
import { B47NicheLab } from './B47NicheLab';
import { P48CameraLab } from './P48CameraLab';
import { C48TraceLab } from './C48TraceLab';
import { B48TrendLab } from './B48TrendLab';
import { P49DiggingLab } from './P49DiggingLab';
import { C49SmeltLab } from './C49SmeltLab';
import { B49HealingLab } from './B49HealingLab';
import { P50OrbitLab } from './P50OrbitLab';
import { C50SpaceMaterialsLab } from './C50SpaceMaterialsLab';
import { B50DetailLab } from './B50DetailLab';
import { L2P1ForceLab } from './L2P1ForceLab';
import { L2C1HeatLab } from './L2C1HeatLab';
import { L2B1LeverLab } from './L2B1LeverLab';
import { L2P33PyramidLab } from './L2P33PyramidLab';
import { L2C33BudgetLab } from './L2C33BudgetLab';
import { L2B33BackupLab } from './L2B33BackupLab';
import { L2P49MetalCostLab } from './L2P49MetalCostLab';
import { L3P1SlopeLab } from './L3P1SlopeLab';
import { L3C1HeatingCurveLab } from './L3C1HeatingCurveLab';
import { L3B1EngineLab } from './L3B1EngineLab';
import { L2P2DensityLab } from './L2P2DensityLab';
import { L2C2FormulaMassLab } from './L2C2FormulaMassLab';
import { L2B2CellSizeLab } from './L2B2CellSizeLab';
import { L3P2GasLab } from './L3P2GasLab';
import { L3C2MoleLab } from './L3C2MoleLab';
import { L3B2DiffusionLab } from './L3B2DiffusionLab';
import { L2P3RampLab } from './L2P3RampLab';
import { L2C3CalorimeterLab } from './L2C3CalorimeterLab';
import { L2B3LeafLab } from './L2B3LeafLab';
import { L3P3HeatEngineLab } from './L3P3HeatEngineLab';
import { L3C3BondEnergyLab } from './L3C3BondEnergyLab';
import { L3B3AtpLab } from './L3B3AtpLab';
import { L2P4WaveLab } from './L2P4WaveLab';
import { L2C4SpectrumLab } from './L2C4SpectrumLab';
import { L2B4WeberLab } from './L2B4WeberLab';
import { L3P4SoundSpeedLab } from './L3P4SoundSpeedLab';
import { L3C4ScatteringLab } from './L3C4ScatteringLab';
import { L3B4LogSensesLab } from './L3B4LogSensesLab';
import { L2P5LeverLab } from './L2P5LeverLab';
import { L2C5HenryLab } from './L2C5HenryLab';
import { L2B5SweatLab } from './L2B5SweatLab';
import { L3P5JackLab } from './L3P5JackLab';
import { L3C5SolubilityCurveLab } from './L3C5SolubilityCurveLab';
import { L3B5SkinLab } from './L3B5SkinLab';
import { L2P6FloatLab } from './L2P6FloatLab';
import { L2C6SortingLab } from './L2C6SortingLab';
import { L2B6HoverLab } from './L2B6HoverLab';
import { L3P6PressureLab } from './L3P6PressureLab';
import { L3C6SeawaterLab } from './L3C6SeawaterLab';
import { L3B6BladderLab } from './L3B6BladderLab';
import { L2P7SeriesLab } from './L2P7SeriesLab';
import { L2C7MetalsLab } from './L2C7MetalsLab';
import { L2B7EelLab } from './L2B7EelLab';
import { L3P7InternalLab } from './L3P7InternalLab';
import { L3C7NernstLab } from './L3C7NernstLab';
import { L3B7NernstLab } from './L3B7NernstLab';
import { L2P8ConductionLab } from './L2P8ConductionLab';
import { L2C8DewPointLab } from './L2C8DewPointLab';
import { L2B8FoxLab } from './L2B8FoxLab';
import { L3P8GlazingLab } from './L3P8GlazingLab';
import { L3C8CloudLab } from './L3C8CloudLab';
import { L3B8PawLab } from './L3B8PawLab';
import { L2P9GrowthLab } from './L2P9GrowthLab';
import { L2C9FertiliserLab } from './L2C9FertiliserLab';
import { L2B9DoublingLab } from './L2B9DoublingLab';
import { L3P9SCurveLab } from './L3P9SCurveLab';
import { L3C9OxideLab } from './L3C9OxideLab';
import { L3B9CycleLab } from './L3B9CycleLab';
import { L2P10SolarLab } from './L2P10SolarLab';
import { L2C10CarbonLab } from './L2C10CarbonLab';
import { L2B10DiversityLab } from './L2B10DiversityLab';
import { L3P10WindLab } from './L3P10WindLab';
import { L3C10SinkLab } from './L3C10SinkLab';
import { L3B10HabitatLab } from './L3B10HabitatLab';
import { L2P11ColumnLab } from './L2P11ColumnLab';
import { L2C11DilutionLab } from './L2C11DilutionLab';
import { L2B11TownLab } from './L2B11TownLab';
import { L3P11ArteryLab } from './L3P11ArteryLab';
import { L3C11BufferLab } from './L3C11BufferLab';
import { L3B11ReceptorLab } from './L3B11ReceptorLab';
import { L2P12ScaleLab } from './L2P12ScaleLab';
import { L2C12PredictLab } from './L2C12PredictLab';
import { L2B12SpreadLab } from './L2B12SpreadLab';
import { L3P12OrbitLab } from './L3P12OrbitLab';
import { L3C12ShellLab } from './L3C12ShellLab';
import { L3B12OddsLab } from './L3B12OddsLab';
import { L2P13GearLab } from './L2P13GearLab';
import { L2C13ChainLab } from './L2C13ChainLab';
import { L2B13LeafLab } from './L2B13LeafLab';
import { L3P13TrainLab } from './L3P13TrainLab';
import { L3C13DensityLab } from './L3C13DensityLab';
import { L3B13StomataLab } from './L3B13StomataLab';
import { L2P14BitsLab } from './L2P14BitsLab';
import { L2C14BondLab } from './L2C14BondLab';
import { L2B14CodeLab } from './L2B14CodeLab';
import { L3P14SampleLab } from './L3P14SampleLab';
import { L3C14DipoleLab } from './L3C14DipoleLab';
import { L3B14MutationLab } from './L3B14MutationLab';
import { L2P15PeriodLab } from './L2P15PeriodLab';
import { L2C15ShiftLab } from './L2C15ShiftLab';
import { L2B15BalanceLab } from './L2B15BalanceLab';
import { L3P15SwingLab } from './L3P15SwingLab';
import { L3C15IceLab } from './L3C15IceLab';
import { L3B15TimeLab } from './L3B15TimeLab';
import { L2P16CompassLab } from './L2P16CompassLab';
import { L2C16CurieLab } from './L2C16CurieLab';
import { L2B16CuesLab } from './L2B16CuesLab';
import { L3P16CoilLab } from './L3P16CoilLab';
import { L3C16LoopLab } from './L3C16LoopLab';
import { L3B16HeadLab } from './L3B16HeadLab';
import { L2P17ColumnLab } from './L2P17ColumnLab';
import { L2P18DischargeLab } from './L2P18DischargeLab';
import { L2C18LoadLab } from './L2C18LoadLab';
import { L2B18OxygenLab } from './L2B18OxygenLab';
import { L3P18TiltLab } from './L3P18TiltLab';
import { L3C18ExponentLab } from './L3C18ExponentLab';
import { L3B18MarginLab } from './L3B18MarginLab';
import { L2P19RunoffLab } from './L2P19RunoffLab';
import { L2C19FertiliserLab } from './L2C19FertiliserLab';
import { L2B19LitterStoreLab } from './L2B19LitterStoreLab';
import { L3P19SoakingLab } from './L3P19SoakingLab';
import { L3C19NitrateLab } from './L3C19NitrateLab';
import { L3B19RottingPeakLab } from './L3B19RottingPeakLab';
import { L2P20PowerLab } from './L2P20PowerLab';
import { L2C20ThicknessLab } from './L2C20ThicknessLab';
import { L2B20ReadingLab } from './L2B20ReadingLab';
import { L3P20BulgeLab } from './L3P20BulgeLab';
import { L3C20ColourLab } from './L3C20ColourLab';
import { L3B20SuddenLab } from './L3B20SuddenLab';
import { L2P21TideLab } from './L2P21TideLab';
import { L2C21ResidenceLab } from './L2C21ResidenceLab';
import { L2B21ATPLab } from './L2B21ATPLab';
import { L3P21TideForceLab } from './L3P21TideForceLab';
import { L3C21RevelleLab } from './L3C21RevelleLab';
import { L3B21SignalLab } from './L3B21SignalLab';
import { L2P22QuakeLab } from './L2P22QuakeLab';
import { L2C22SpectrumLab } from './L2C22SpectrumLab';
import { L2B22EchoLab } from './L2B22EchoLab';
import { L3P22ShadowLab } from './L3P22ShadowLab';
import { L3C22LadderLab } from './L3C22LadderLab';
import { L3B22ImpedanceLab } from './L3B22ImpedanceLab';
import { L2P23FatigueLab } from './L2P23FatigueLab';
import { L2C23ZincLab } from './L2C23ZincLab';
import { L2B23ClosingLab } from './L2B23ClosingLab';
import { L3P23ToughnessLab } from './L3P23ToughnessLab';
import { L3C23ReachLab } from './L3C23ReachLab';
import { L3B23InradiusLab } from './L3B23InradiusLab';
import { L2P24NetworkLab } from './L2P24NetworkLab';
import { L2C24JunctionLab } from './L2C24JunctionLab';
import { L2B24QueueLab } from './L2B24QueueLab';
import { L3P24CutLab } from './L3P24CutLab';
import { L3C24ControlLab } from './L3C24ControlLab';
import { L3B24MurrayLab } from './L3B24MurrayLab';
import { L2P25DoublingLab } from './L2P25DoublingLab';
import { L2C25ChainLab } from './L2C25ChainLab';
import { L2B25CascadeLab } from './L2B25CascadeLab';
import { L3P25MapLab } from './L3P25MapLab';
import { L3C25BranchLab } from './L3C25BranchLab';
import { L3B25BufferLab } from './L3B25BufferLab';
import { L2P26IsobarLab } from './L2P26IsobarLab';
import { L2C26StabilityLab } from './L2C26StabilityLab';
import { L2B26CricketLab } from './L2B26CricketLab';
import { L3P26GeostrophicLab } from './L3P26GeostrophicLab';
import { L3C26TriggerLab } from './L3C26TriggerLab';
import { L3B26ThermalLab } from './L3B26ThermalLab';
import { L2P27TransitLab } from './L2P27TransitLab';
import { L2C27CutterLab } from './L2C27CutterLab';
import { L2B27MarginLab } from './L2B27MarginLab';
import { L3P27RingLab } from './L3P27RingLab';
import { L3C27BranchLab } from './L3C27BranchLab';
import { L3B27BrushBorderLab } from './L3B27BrushBorderLab';
import { L2P28OutputLab } from './L2P28OutputLab';
import { L3P28FillingLab } from './L3P28FillingLab';
import { L3C28CountLab } from './L3C28CountLab';
import { L3B28CurveLab } from './L3B28CurveLab';
import { L2C28SugarLab } from './L2C28SugarLab';
import { L2B28OxygenLab } from './L2B28OxygenLab';
import { L2P29AirLab } from './L2P29AirLab';
import { L2C29SoapLab } from './L2C29SoapLab';
import { L2B29ClockLab } from './L2B29ClockLab';
import { L3P29JetLab } from './L3P29JetLab';
import { L3C29DecadeLab } from './L3C29DecadeLab';
import { L3B29CurveLab } from './L3B29CurveLab';
import { L2P30TollLab } from './L2P30TollLab';
import { L2C30SwitchLab } from './L2C30SwitchLab';
import { L2B30LockLab } from './L2B30LockLab';
import { L3P30VolumeLab } from './L3P30VolumeLab';
import { L3C30GateLab } from './L3C30GateLab';
import { L3B30PocketLab } from './L3B30PocketLab';
import { L2P31TowerLab } from './L2P31TowerLab';
import { L2C31RiverLab } from './L2C31RiverLab';
import { L2B31LadderLab } from './L2B31LadderLab';
import { L3P31SewerLab } from './L3P31SewerLab';
import { L3C31LadderLab } from './L3C31LadderLab';
import { L3B31FilmLab } from './L3B31FilmLab';
import { L2P32SettlingLab } from './L2P32SettlingLab';
import { L2C32PlumeLab } from './L2C32PlumeLab';
import { L2B32TreeLab } from './L2B32TreeLab';
import { L3P32FilterLab } from './L3P32FilterLab';
import { L3C32RidgeLab } from './L3C32RidgeLab';
import { L3B32CycleLab } from './L3B32CycleLab';
import { L3P33PathwayLab } from './L3P33PathwayLab';
import { L3C33RatioLab } from './L3C33RatioLab';
import { L3B33PortfolioLab } from './L3B33PortfolioLab';
import { L2P34DepthLab } from './L2P34DepthLab';
import { L2C34SaltLab } from './L2C34SaltLab';
import { L2B34ThresholdLab } from './L2B34ThresholdLab';
import { L3P34DemandLab } from './L3P34DemandLab';
import { L3C34ValleyLab } from './L3C34ValleyLab';
import { L3B34RaceLab } from './L3B34RaceLab';
import { L2P35BaleLab } from './L2P35BaleLab';
import { L2C35RoutesLab } from './L2C35RoutesLab';
import { L2B35HeapLab } from './L2B35HeapLab';
import { L3P35DividerLab } from './L3P35DividerLab';
import { L3C35MeltLab } from './L3C35MeltLab';
import { L3B35HeapLab } from './L3B35HeapLab';
import { L3P36BedLab } from './L3P36BedLab';
import { L3C36TankLab } from './L3C36TankLab';
import { L3B36ClumpLab } from './L3B36ClumpLab';
import { L2P37HillLab } from './L2P37HillLab';
import { L2C37CellLab } from './L2C37CellLab';
import { L2B37StoresLab } from './L2B37StoresLab';
import { L3P37PipeLab } from './L3P37PipeLab';
import { L3C37CellLab } from './L3C37CellLab';
import { L3B37PathLab } from './L3B37PathLab';
import { L2P38RobotLab } from './L2P38RobotLab';
import { L2C38SensorLab } from './L2C38SensorLab';
import { L2B38BatLab } from './L2B38BatLab';
import { L3P38DelayLab } from './L3P38DelayLab';
import { L3C38NoiseLab } from './L3C38NoiseLab';
import { L3B38EarLab } from './L3B38EarLab';
import { L2P36BedLab } from './L2P36BedLab';
import { L2C36TankLab } from './L2C36TankLab';
import { L2B36DishLab } from './L2B36DishLab';
import { L2C17SteelLab } from './L2C17SteelLab';
import { L2B17HollowLab } from './L2B17HollowLab';
import { L3P17BucklingLab } from './L3P17BucklingLab';
import { L3C17ExpansionLab } from './L3C17ExpansionLab';
import { L3B17StiffnessLab } from './L3B17StiffnessLab';

export interface LabProps {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

/**
 * Visual labs for Big Idea 33+. Looked up by lesson id so LessonShell does not need
 * another import and ternary branch per lesson.
 */
export const EXTENDED_LAB_COMPONENTS: Record<string, ComponentType<LabProps>> = {
    p33: P33EnergyLadderLab,
    c33: C33NutrientCycleLab,
    b33: B33EcosystemServicesLab,
    p34: P34IrrigationLab,
    c34: C34FertilizerLab,
    b34: B34FarmTeamLab,
    p35: P35SortingMachineLab,
    c35: C35MeltRemakeLab,
    b35: B35CompostCrewLab,
    p36: P36FilterLab,
    c36: C36ChlorineLab,
    b36: B36WaterDetectiveLab,
    p37: P37PumpedHydroLab,
    c37: C37BatteryLab,
    b37: B37BodyBatteryLab,
    p38: P38FeedbackLoopLab,
    c38: C38PhotoresistorLab,
    b38: B38NatureRobotsLab,
    p39: P39LogicGateLab,
    c39: C39SemiconductorLab,
    b39: B39NeuronLab,
    p40: P40MeasurementLab,
    c40: C40FairTestLab,
    b40: B40EvidenceLab,
    p41: P41ProbabilityLab,
    c41: C41CollisionLab,
    b41: B41InheritanceLab,
    p42: P42FollowThroughLab,
    c42: C42HydrationLab,
    b42: B42RecoveryLab,
    p43: P43ImpactLab,
    c43: C43FoamLab,
    b43: B43AccessLab,
    p44: P44MaterialTestLab,
    c44: C44ArrangementLab,
    b44: B44LayeredLab,
    p45: P45DistanceLab,
    c45: C45AbsorberLab,
    b45: B45HairCellLab,
    p46: P46LightMixLab,
    c46: C46FadingLab,
    b46: B46ConeCellLab,
    p47: P47TerritoryLab,
    c47: C47ScentLab,
    b47: B47NicheLab,
    p48: P48CameraLab,
    c48: C48TraceLab,
    b48: B48TrendLab,
    p49: P49DiggingLab,
    c49: C49SmeltLab,
    b49: B49HealingLab,
    p50: P50OrbitLab,
    c50: C50SpaceMaterialsLab,
    b50: B50DetailLab,
    l2p1: L2P1ForceLab,
    l2c1: L2C1HeatLab,
    l2b1: L2B1LeverLab,
    l2p33: L2P33PyramidLab,
    l2c33: L2C33BudgetLab,
    l2b33: L2B33BackupLab,
    l2p49: L2P49MetalCostLab,
    l3p1: L3P1SlopeLab,
    l3c1: L3C1HeatingCurveLab,
    l3b1: L3B1EngineLab,
    l2p2: L2P2DensityLab,
    l2c2: L2C2FormulaMassLab,
    l2b2: L2B2CellSizeLab,
    l3p2: L3P2GasLab,
    l3c2: L3C2MoleLab,
    l3b2: L3B2DiffusionLab,
    l2p3: L2P3RampLab,
    l2c3: L2C3CalorimeterLab,
    l2b3: L2B3LeafLab,
    l3p3: L3P3HeatEngineLab,
    l3c3: L3C3BondEnergyLab,
    l3b3: L3B3AtpLab,
    l2p4: L2P4WaveLab,
    l2c4: L2C4SpectrumLab,
    l2b4: L2B4WeberLab,
    l3p4: L3P4SoundSpeedLab,
    l3c4: L3C4ScatteringLab,
    l3b4: L3B4LogSensesLab,
    l2p5: L2P5LeverLab,
    l2c5: L2C5HenryLab,
    l2b5: L2B5SweatLab,
    l3p5: L3P5JackLab,
    l3c5: L3C5SolubilityCurveLab,
    l3b5: L3B5SkinLab,
    l2p6: L2P6FloatLab,
    l2c6: L2C6SortingLab,
    l2b6: L2B6HoverLab,
    l3p6: L3P6PressureLab,
    l3c6: L3C6SeawaterLab,
    l3b6: L3B6BladderLab,
    l2p7: L2P7SeriesLab,
    l2c7: L2C7MetalsLab,
    l2b7: L2B7EelLab,
    l3p7: L3P7InternalLab,
    l3c7: L3C7NernstLab,
    l3b7: L3B7NernstLab,
    l2p8: L2P8ConductionLab,
    l2c8: L2C8DewPointLab,
    l2b8: L2B8FoxLab,
    l3p8: L3P8GlazingLab,
    l3c8: L3C8CloudLab,
    l3b8: L3B8PawLab,
    l2p9: L2P9GrowthLab,
    l2c9: L2C9FertiliserLab,
    l2b9: L2B9DoublingLab,
    l3p9: L3P9SCurveLab,
    l3c9: L3C9OxideLab,
    l3b9: L3B9CycleLab,
    l2p10: L2P10SolarLab,
    l2c10: L2C10CarbonLab,
    l2b10: L2B10DiversityLab,
    l3p10: L3P10WindLab,
    l3c10: L3C10SinkLab,
    l3b10: L3B10HabitatLab,
    l2p11: L2P11ColumnLab,
    l2c11: L2C11DilutionLab,
    l2b11: L2B11TownLab,
    l3p11: L3P11ArteryLab,
    l3c11: L3C11BufferLab,
    l3b11: L3B11ReceptorLab,
    l2p12: L2P12ScaleLab,
    l2c12: L2C12PredictLab,
    l2b12: L2B12SpreadLab,
    l3p12: L3P12OrbitLab,
    l3c12: L3C12ShellLab,
    l3b12: L3B12OddsLab,
    l2p13: L2P13GearLab,
    l2c13: L2C13ChainLab,
    l2b13: L2B13LeafLab,
    l3p13: L3P13TrainLab,
    l3c13: L3C13DensityLab,
    l3b13: L3B13StomataLab,
    l2p14: L2P14BitsLab,
    l2c14: L2C14BondLab,
    l2b14: L2B14CodeLab,
    l3p14: L3P14SampleLab,
    l3c14: L3C14DipoleLab,
    l3b14: L3B14MutationLab,
    l2p15: L2P15PeriodLab,
    l2c15: L2C15ShiftLab,
    l2b15: L2B15BalanceLab,
    l3p15: L3P15SwingLab,
    l3c15: L3C15IceLab,
    l3b15: L3B15TimeLab,
    l2p16: L2P16CompassLab,
    l2c16: L2C16CurieLab,
    l2b16: L2B16CuesLab,
    l3p16: L3P16CoilLab,
    l3c16: L3C16LoopLab,
    l3b16: L3B16HeadLab,
    l2p17: L2P17ColumnLab,
    l2p18: L2P18DischargeLab,
    l2c18: L2C18LoadLab,
    l2b18: L2B18OxygenLab,
    l3p18: L3P18TiltLab,
    l3c18: L3C18ExponentLab,
    l3b18: L3B18MarginLab,
    l2p19: L2P19RunoffLab,
    l2c19: L2C19FertiliserLab,
    l2b19: L2B19LitterStoreLab,
    l3p19: L3P19SoakingLab,
    l3c19: L3C19NitrateLab,
    l3b19: L3B19RottingPeakLab,
    l2p20: L2P20PowerLab,
    l2c20: L2C20ThicknessLab,
    l2b20: L2B20ReadingLab,
    l3p20: L3P20BulgeLab,
    l3c20: L3C20ColourLab,
    l3b20: L3B20SuddenLab,
    l2p21: L2P21TideLab,
    l2c21: L2C21ResidenceLab,
    l2b21: L2B21ATPLab,
    l3p21: L3P21TideForceLab,
    l3c21: L3C21RevelleLab,
    l3b21: L3B21SignalLab,
    l2p22: L2P22QuakeLab,
    l2c22: L2C22SpectrumLab,
    l2b22: L2B22EchoLab,
    l3p22: L3P22ShadowLab,
    l3c22: L3C22LadderLab,
    l3b22: L3B22ImpedanceLab,
    l2p23: L2P23FatigueLab,
    l2c23: L2C23ZincLab,
    l2b23: L2B23ClosingLab,
    l3p23: L3P23ToughnessLab,
    l3c23: L3C23ReachLab,
    l3b23: L3B23InradiusLab,
    l2p24: L2P24NetworkLab,
    l2c24: L2C24JunctionLab,
    l2b24: L2B24QueueLab,
    l3p24: L3P24CutLab,
    l3c24: L3C24ControlLab,
    l3b24: L3B24MurrayLab,
    l2p25: L2P25DoublingLab,
    l2c25: L2C25ChainLab,
    l2b25: L2B25CascadeLab,
    l3p25: L3P25MapLab,
    l3c25: L3C25BranchLab,
    l3b25: L3B25BufferLab,
    l2p26: L2P26IsobarLab,
    l2c26: L2C26StabilityLab,
    l2b26: L2B26CricketLab,
    l3p26: L3P26GeostrophicLab,
    l3c26: L3C26TriggerLab,
    l3b26: L3B26ThermalLab,
    l2p27: L2P27TransitLab,
    l2c27: L2C27CutterLab,
    l2b27: L2B27MarginLab,
    l3p27: L3P27RingLab,
    l3c27: L3C27BranchLab,
    l3b27: L3B27BrushBorderLab,
    l2p28: L2P28OutputLab,
    l3p28: L3P28FillingLab,
    l3c28: L3C28CountLab,
    l3b28: L3B28CurveLab,
    l2c28: L2C28SugarLab,
    l2b28: L2B28OxygenLab,
    l2p29: L2P29AirLab,
    l2c29: L2C29SoapLab,
    l2b29: L2B29ClockLab,
    l3p29: L3P29JetLab,
    l3c29: L3C29DecadeLab,
    l3b29: L3B29CurveLab,
    l2p30: L2P30TollLab,
    l2c30: L2C30SwitchLab,
    l2b30: L2B30LockLab,
    l3p30: L3P30VolumeLab,
    l3c30: L3C30GateLab,
    l3b30: L3B30PocketLab,
    l2p31: L2P31TowerLab,
    l2c31: L2C31RiverLab,
    l2b31: L2B31LadderLab,
    l3p31: L3P31SewerLab,
    l3c31: L3C31LadderLab,
    l3b31: L3B31FilmLab,
    l2p32: L2P32SettlingLab,
    l2c32: L2C32PlumeLab,
    l2b32: L2B32TreeLab,
    l3p32: L3P32FilterLab,
    l3c32: L3C32RidgeLab,
    l3b32: L3B32CycleLab,
    l3p33: L3P33PathwayLab,
    l3c33: L3C33RatioLab,
    l3b33: L3B33PortfolioLab,
    l2p34: L2P34DepthLab,
    l2c34: L2C34SaltLab,
    l2b34: L2B34ThresholdLab,
    l3p34: L3P34DemandLab,
    l3c34: L3C34ValleyLab,
    l3b34: L3B34RaceLab,
    l2p35: L2P35BaleLab,
    l2c35: L2C35RoutesLab,
    l2b35: L2B35HeapLab,
    l3p35: L3P35DividerLab,
    l3c35: L3C35MeltLab,
    l3b35: L3B35HeapLab,
    l3p36: L3P36BedLab,
    l3c36: L3C36TankLab,
    l3b36: L3B36ClumpLab,
    l2p37: L2P37HillLab,
    l2c37: L2C37CellLab,
    l2b37: L2B37StoresLab,
    l3p37: L3P37PipeLab,
    l3c37: L3C37CellLab,
    l3b37: L3B37PathLab,
    l2p38: L2P38RobotLab,
    l2c38: L2C38SensorLab,
    l2b38: L2B38BatLab,
    l3p38: L3P38DelayLab,
    l3c38: L3C38NoiseLab,
    l3b38: L3B38EarLab,
    l2p36: L2P36BedLab,
    l2c36: L2C36TankLab,
    l2b36: L2B36DishLab,
    l2c17: L2C17SteelLab,
    l2b17: L2B17HollowLab,
    l3p17: L3P17BucklingLab,
    l3c17: L3C17ExpansionLab,
    l3b17: L3B17StiffnessLab,
};
