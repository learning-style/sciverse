import { useMemo, useState, useCallback, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Beaker, Dna, Atom } from 'lucide-react';
import { SocraticChat } from '../components/SocraticChat';
import { useDialogEngine } from '../hooks/useDialogEngine';
import { LESSON_SCRIPTS, LESSON_REGISTRY } from '../content/lessons';
import { LEVEL1_MAX_VISIBLE_CONTROLS, LEVEL1_NORMALIZATION_ENABLED } from '../content/level1Standard';
import { SimAction, LessonMeta } from '../types';
import { C1ParticleLab } from '../components/visuals/C1ParticleLab';
import { P1CrateLab } from '../components/visuals/P1CrateLab';
import { B1MuscleLab } from '../components/visuals/B1MuscleLab';
import { P2StatesLab } from '../components/visuals/P2StatesLab';
import { C2AtomsLab } from '../components/visuals/C2AtomsLab';
import { B2CellsLab } from '../components/visuals/B2CellsLab';
import { P3EnergyRampLab } from '../components/visuals/P3EnergyRampLab';
import { C3ReactionsLab } from '../components/visuals/C3ReactionsLab';
import { B3FoodChainLab } from '../components/visuals/B3FoodChainLab';
import { P4SoundWavesLab } from '../components/visuals/P4SoundWavesLab';
import { C4LightColorLab } from '../components/visuals/C4LightColorLab';
import { B4SensesLab } from '../components/visuals/B4SensesLab';
import { P5LeversLab } from '../components/visuals/P5LeversLab';
import { C5DissolvingLab } from '../components/visuals/C5DissolvingLab';
import { B5HomeostasisLab } from '../components/visuals/B5HomeostasisLab';
import { P6DensityLab } from '../components/visuals/P6DensityLab';
import { C6MixturesLab } from '../components/visuals/C6MixturesLab';
import { B6FishLab } from '../components/visuals/B6FishLab';
import { P7CircuitsLab } from '../components/visuals/P7CircuitsLab';
import { C7BatteryLab } from '../components/visuals/C7BatteryLab';
import { B7NerveLab } from '../components/visuals/B7NerveLab';
import { P8HeatLab } from '../components/visuals/P8HeatLab';
import { C8WaterCycleLab } from '../components/visuals/C8WaterCycleLab';
import { B8AdaptationsLab } from '../components/visuals/B8AdaptationsLab';
import { P9MeasuringLab } from '../components/visuals/P9MeasuringLab';
import { C9NutrientsLab } from '../components/visuals/C9NutrientsLab';
import { B9CellDivisionLab } from '../components/visuals/B9CellDivisionLab';
import { P10EnergyLab } from '../components/visuals/P10EnergyLab';
import { C10PollutionLab } from '../components/visuals/C10PollutionLab';
import { B10EcosystemsLab } from '../components/visuals/B10EcosystemsLab';
import { P11BloodPressureLab } from '../components/visuals/P11BloodPressureLab';
import { C11AcidsBasesLab } from '../components/visuals/C11AcidsBasesLab';
import { B11ImmuneLab } from '../components/visuals/B11ImmuneLab';
import { P12GravityLab } from '../components/visuals/P12GravityLab';
import { C12PeriodicTableLab } from '../components/visuals/C12PeriodicTableLab';
import { B12NaturalSelectionLab } from '../components/visuals/B12NaturalSelectionLab';
import { P13GearsLab } from '../components/visuals/P13GearsLab';
import { C13PolymersLab } from '../components/visuals/C13PolymersLab';
import { B13PhotosynthesisLab } from '../components/visuals/B13PhotosynthesisLab';
import { P14WavesLab } from '../components/visuals/P14WavesLab';
import { C14BondingLab } from '../components/visuals/C14BondingLab';
import { B14DNALab } from '../components/visuals/B14DNALab';
import { P15PendulumLab } from '../components/visuals/P15PendulumLab';
import { C15EquilibriumLab } from '../components/visuals/C15EquilibriumLab';
import { B15PredatorPreyLab } from '../components/visuals/B15PredatorPreyLab';
import { P16MagnetNavigationLab } from '../components/visuals/P16MagnetNavigationLab';
import { C16MagneticMaterialsLab } from '../components/visuals/C16MagneticMaterialsLab';
import { B16AnimalMagneticSensingLab } from '../components/visuals/B16AnimalMagneticSensingLab';
import { P17StructuresStandingLab } from '../components/visuals/P17StructuresStandingLab';
import { C17ConstructionMaterialsLab } from '../components/visuals/C17ConstructionMaterialsLab';
import { B17BoneStructureStrengthLab } from '../components/visuals/B17BoneStructureStrengthLab';
import { P18RiversShapeLandLab } from '../components/visuals/P18RiversShapeLandLab';
import { C18DissolvedMineralsLab } from '../components/visuals/C18DissolvedMineralsLab';
import { B18RiverHabitatsLab } from '../components/visuals/B18RiverHabitatsLab';
import { P19SoilSupportsLifeLab } from '../components/visuals/P19SoilSupportsLifeLab';
import { C19SoilChemistryLab } from '../components/visuals/C19SoilChemistryLab';
import { B19SoilBiodiversityLab } from '../components/visuals/B19SoilBiodiversityLab';
import { P20LensesVisionLab } from '../components/visuals/P20LensesVisionLab';
import { C20OpticalMaterialsLab } from '../components/visuals/C20OpticalMaterialsLab';
import { B20EyeFocusingLab } from '../components/visuals/B20EyeFocusingLab';
import { P21TidalCyclesLab } from '../components/visuals/P21TidalCyclesLab';
import { C21CarbonCycleLab } from '../components/visuals/C21CarbonCycleLab';
import { B21RespirationCycleLab } from '../components/visuals/B21RespirationCycleLab';
import { P22SeismicWavesLab } from '../components/visuals/P22SeismicWavesLab';
import { C22SpectroscopyLab } from '../components/visuals/C22SpectroscopyLab';
import { B22UltrasoundLab } from '../components/visuals/B22UltrasoundLab';
import { P23StressFractureLab } from '../components/visuals/P23StressFractureLab';
import { C23CorrosionLab } from '../components/visuals/C23CorrosionLab';
import { B23WoundHealingLab } from '../components/visuals/B23WoundHealingLab';
import { P24FlowNetworksLab } from '../components/visuals/P24FlowNetworksLab';
import { C24ReactionNetworkLab } from '../components/visuals/C24ReactionNetworkLab';
import { B24VascularTransportLab } from '../components/visuals/B24VascularTransportLab';
import { P26WeatherLab } from '../components/visuals/P26WeatherLab';
import { C26WeatherLab } from '../components/visuals/C26WeatherLab';
import { B26WeatherLab } from '../components/visuals/B26WeatherLab';
import { P25ChaosMotionLab } from '../components/visuals/P25ChaosMotionLab';
import { C25ChainReactionLab } from '../components/visuals/C25ChainReactionLab';
import { B25MutationCascadeLab } from '../components/visuals/B25MutationCascadeLab';
import { P27DigestionPhysicsLab } from '../components/visuals/P27DigestionPhysicsLab';
import { C27DigestionChemistryLab } from '../components/visuals/C27DigestionChemistryLab';
import { B27DigestionBiologyLab } from '../components/visuals/B27DigestionBiologyLab';
import { P28BodySystemsPhysicsLab } from '../components/visuals/P28BodySystemsPhysicsLab';
import { C28BodySystemsChemistryLab } from '../components/visuals/C28BodySystemsChemistryLab';
import { B28BodySystemsBiologyLab } from '../components/visuals/B28BodySystemsBiologyLab';
import { P29DiseaseSpreadPhysicsLab } from '../components/visuals/P29DiseaseSpreadPhysicsLab';
import { C29DiseaseSpreadChemistryLab } from '../components/visuals/C29DiseaseSpreadChemistryLab';
import { B29DiseaseSpreadBiologyLab } from '../components/visuals/B29DiseaseSpreadBiologyLab';
import { P30MedicineTransportPhysicsLab } from '../components/visuals/P30MedicineTransportPhysicsLab';
import { C30MedicineChemistryLab } from '../components/visuals/C30MedicineChemistryLab';
import { B30MedicineBiologyLab } from '../components/visuals/B30MedicineBiologyLab';
import { P31WaterWastePhysicsLab } from '../components/visuals/P31WaterWastePhysicsLab';
import { C31WaterWasteChemistryLab } from '../components/visuals/C31WaterWasteChemistryLab';
import { B31WaterWasteBiologyLab } from '../components/visuals/B31WaterWasteBiologyLab';
import { P32AirQualityPhysicsLab } from '../components/visuals/P32AirQualityPhysicsLab';
import { C32AirQualityChemistryLab } from '../components/visuals/C32AirQualityChemistryLab';
import { B32AirQualityBiologyLab } from '../components/visuals/B32AirQualityBiologyLab';
import { EXTENDED_LAB_COMPONENTS } from '../components/visuals/extendedLabs';
import { lessonCode } from '../lessonCode';

const DISCIPLINE_CONFIG = {
    physics: { icon: Atom, color: 'text-indigo-600', bg: 'bg-indigo-500/10', border: 'border-indigo-500/30', accent: 'indigo' },
    chemistry: { icon: Beaker, color: 'text-emerald-700', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', accent: 'emerald' },
    biology: { icon: Dna, color: 'text-rose-600', bg: 'bg-rose-500/10', border: 'border-rose-500/30', accent: 'rose' },
} as const;

// Lessons whose visual draws its own controls, so the shell must not add a second
// floating dock over the top of it. Every lab in extendedLabs.ts is one of these and is
// covered automatically at the point of use; this list is the Level 1 labs, which are
// paired through the ternary chain below and are not in that map.
const LESSONS_WITH_NATIVE_CONTROLS = new Set([
    'p1', 'c1', 'p2', 'c2', 'b2',
    'p3', 'c3', 'b3',
    'p4', 'c4', 'b4',
    'p5', 'c5', 'b5',
    'p6',
    'p10', 'c10', 'b10',
    'p11', 'c11', 'b11',
    'p12', 'c12', 'b12',
    'p13', 'c13', 'b13',
    'p14', 'c14', 'b14',
    'p15', 'c15', 'b15',
    'p16', 'c16', 'b16',
    'p17', 'c17', 'b17',
    'p18', 'c18', 'b18',
    'p19', 'c19', 'b19',
    'p20', 'c20', 'b20',
    'p21', 'c21', 'b21',
    'p22', 'c22', 'b22',
    'p23', 'c23', 'b23',
    'p24', 'c24', 'b24',
    'p25', 'c25', 'b25',
    'p26', 'c26', 'b26',
    'p27', 'c27', 'b27',
    'p28', 'c28', 'b28',
    'p29', 'c29', 'b29',
    'p30', 'c30', 'b30',
    'p31', 'c31', 'b31',
    'p32', 'c32', 'b32',
    'p33', 'c33', 'b33',
    'p34', 'c34', 'b34',
    'p35', 'c35', 'b35',
    'p36', 'c36', 'b36',
    'p37', 'c37', 'b37',
    'p38', 'c38', 'b38',
    'p39', 'c39', 'b39',
    'p40', 'c40', 'b40',
    'p41', 'c41', 'b41',
    'p42', 'c42', 'b42',
    'p43', 'c43', 'b43',
    'p44', 'c44', 'b44',
    'p45', 'c45', 'b45',
    'p46', 'c46', 'b46',
    'p47', 'c47', 'b47',
    'p48', 'c48', 'b48',
    'p49', 'c49', 'b49',
    'p50', 'c50', 'b50',
    'l2p1', 'l2c1', 'l2b1',
    'l2p33', 'l2c33', 'l2b33', 'l2p49',
    'l3p1', 'l3c1', 'l3b1',
    'l2p2', 'l2c2', 'l2b2',
    'l3p2', 'l3c2', 'l3b2',
    'l2p3', 'l2c3', 'l2b3',
    'l3p3', 'l3c3', 'l3b3',
    'l2p4', 'l2c4', 'l2b4',
    'l3p4', 'l3c4', 'l3b4',
    'l2p5', 'l2c5', 'l2b5',
    'l3p5', 'l3c5', 'l3b5',
    'l2p6', 'l2c6', 'l2b6',
    'l3p6', 'l3c6', 'l3b6',
    'l2p7', 'l2c7', 'l2b7',
    'l3p7', 'l3c7', 'l3b7',
    'l2p8', 'l2c8', 'l2b8',
    'l3p8', 'l3c8', 'l3b8',
    'l2p9', 'l2c9', 'l2b9',
    'l3p9', 'l3c9', 'l3b9',
    'l2p10', 'l2c10', 'l2b10',
    'l3p10', 'l3c10', 'l3b10',
    'l2p11', 'l2c11', 'l2b11',
    'l3p11', 'l3c11', 'l3b11',
    'l2p12', 'l2c12', 'l2b12',
    'l3p12', 'l3c12', 'l3b12',
    'l2p13', 'l2c13', 'l2b13',
    'l3p13', 'l3c13', 'l3b13',
    'l2p14', 'l2c14', 'l2b14',
    'l3p14', 'l3c14', 'l3b14',
    'l2p15', 'l2c15', 'l2b15',
    'l3p15', 'l3c15', 'l3b15',
    'l2p16', 'l2c16', 'l2b16',
    'l3p16', 'l3c16', 'l3b16',
    'l2p17', 'l2c17', 'l2b17',
    'l2p18', 'l2c18', 'l2b18',
    'l3p18', 'l3c18', 'l3b18',
    'l2p19', 'l2c19', 'l2b19',
    'l3p19', 'l3c19', 'l3b19',
    'l2p20', 'l2c20', 'l2b20',
    'l3p20', 'l3c20', 'l3b20',
    'l2p21', 'l2c21', 'l2b21',
    'l3p21', 'l3c21', 'l3b21',
    'l2p22', 'l2c22', 'l2b22',
    'l3p22', 'l3c22', 'l3b22',
    'l2p23', 'l2c23', 'l2b23',
    'l3p23', 'l3c23', 'l3b23',
    'l2p24', 'l2c24', 'l2b24',
    'l3p24', 'l3c24', 'l3b24',
    'l2p25', 'l2c25', 'l2b25',
    'l3p25', 'l3c25', 'l3b25',
    'l2p26', 'l2c26', 'l2b26',
    'l3p26', 'l3c26', 'l3b26',
    'l2p27', 'l2c27', 'l2b27',
    'l3p27', 'l3c27', 'l3b27',
    'l2p28', 'l2c28', 'l2b28',
    'l3p28', 'l3c28', 'l3b28',
    'l2p29', 'l2c29', 'l2b29',
    'l3p29', 'l3c29', 'l3b29',
    'l2p30', 'l2c30', 'l2b30',
    'l3p30', 'l3c30', 'l3b30',
    'l2p31', 'l2c31', 'l2b31',
    'l3p31', 'l3c31', 'l3b31',
    'l2p32', 'l2c32', 'l2b32',
    'l3p32', 'l3c32', 'l3b32',
    'l3p17', 'l3c17', 'l3b17',
]);

interface WalkthroughGuide {
    title: string;
    instruction: string;
    next: string;
}

interface BigIdeaEnhancement {
    lens: string;
    experiment: string;
    vocab: string[];
}

const BIG_IDEA_ENHANCEMENTS: Record<number, BigIdeaEnhancement> = {
    16: {
        lens: 'A magnet\'s pull reaches across empty space, with nothing to see in between. That same invisible pull turns a compass needle, decides which metals stick, and helps a bird find its way.',
        experiment: 'Change one field-related control and predict the direction of alignment before observing the visual response.',
        vocab: ['magnetic field', 'domain alignment', 'magnetoreception'],
    },
    17: {
        lens: 'A structure stands up by passing the weight it carries down through itself and into the ground. The shape matters as much as what it is made of.',
        experiment: 'Add more weight, then change the shape or the material and watch where the strain moves to.',
        vocab: ['load path', 'compression', 'torsion'],
    },
    18: {
        lens: 'Moving water picks land up, carries it along and drops it somewhere else. That changes the shape of the ground and the homes of everything living in it.',
        experiment: 'Adjust flow speed and slope, then compare deposition zones with habitat quality indicators.',
        vocab: ['erosion', 'sediment transport', 'riparian zone'],
    },
    19: {
        lens: 'Soil is alive. It sits between bare rock and everything that grows, and a small change in it can change which plants and animals are able to live there.',
        experiment: 'Modify moisture or nutrient balance and watch how microbial activity and plant support indicators shift together.',
        vocab: ['soil profile', 'nutrient cycling', 'microbiome'],
    },
    20: {
        lens: 'Seeing means bending light so it lands in exactly the right place. Glass does that in a camera, and the living lens in your eye does the same job by changing shape.',
        experiment: 'Shift one focusing or refractive variable and observe whether image quality improves or degrades first.',
        vocab: ['refraction', 'focal length', 'accommodation'],
    },
    21: {
        lens: 'The same matter gets used over and over, going round a loop. Energy passes through and is spent, but the material comes back.',
        experiment: 'Speed up one cycle process and inspect where buildup or depletion begins to appear in the loop.',
        vocab: ['feedback loop', 'flux', 'reservoir'],
    },
    22: {
        lens: 'Waves can show you something you cannot see, by bouncing off it and coming back. How small a thing you can pick out depends on which wave you use.',
        experiment: 'Adjust wave frequency and medium properties, then compare how signal clarity changes across targets.',
        vocab: ['wavelength', 'resolution', 'attenuation'],
    },
    23: {
        lens: 'Damage and repair are a race against each other. The same idea covers a bone that cracks, metal that rusts and a cut that heals.',
        experiment: 'Raise stress while changing protection or repair factors to identify the threshold where failure accelerates.',
        vocab: ['fatigue', 'oxidation', 'regeneration'],
    },
    24: {
        lens: 'A network carries things along joined-up paths, and each path can only take so much at once. One narrow spot slows down everything behind it.',
        experiment: 'Squeeze one path shut and follow where the pressure, the flow or the substance goes instead.',
        vocab: ['throughput', 'bottleneck', 'homeodynamic balance'],
    },
    25: {
        lens: 'Some things hold steady for a long time and then change all at once, because a small nudge grows bigger as it travels. That makes them hard to predict, though patterns still help.',
        experiment: 'Apply a tiny initial perturbation and compare divergence after multiple simulation cycles.',
        vocab: ['nonlinearity', 'sensitivity', 'cascade'],
    },
};

function getInteractiveTask(phase: string): string {
    if (phase === 'intro') return `Move one slider under the picture and watch what changes, then read the question on the left.`;
    if (phase === 'checkpoint') return 'Say what you think will happen before you move anything, then move one slider and see.';
    if (phase === 'discovery') return 'Go back to one earlier step and say, in your own words, what caused what.';
    if (phase === 'complete') return 'Move the sliders once more and check the summary table matches what you saw.';
    return 'Move one slider, then describe what changed in the picture and why.';
}

function getWalkthroughGuide(lesson: LessonMeta, phase: string): WalkthroughGuide {
    const phaseLabel = phase.replace(/_/g, ' ');

    if (lesson.id === 'p10') {
        const p10Guides: Record<string, WalkthroughGuide> = {
            intro: {
                title: 'Start Comparing Power Sources',
                instruction: 'Work through the stages in order: Fossil, Solar, Wind, Hydro, then Compare.',
                next: 'After Compare, use the Checkpoint to test a night with almost no wind.'
            },
            fossil: {
                title: 'Start With Fossil Fuels',
                instruction: 'Turn on Pollution to see what burning fuel puts into the air while it makes the power.',
                next: 'Switch to Solar to see a source that makes no smoke at all.'
            },
            solar: {
                title: 'See What Solar Needs',
                instruction: 'Watch how much power it makes, then switch on Night to see what is left without sunlight.',
                next: 'Move to Wind for another source that never runs out.'
            },
            wind: {
                title: 'See How Much Wind Changes',
                instruction: 'Watch the turbine, then switch on Calm Wind to see what happens on a still day.',
                next: 'Continue to Hydro to compare a source that is steadier still.'
            },
            hydro: {
                title: 'Water Power, Steady All Day',
                instruction: 'Hydro is water power, and it keeps going day and night. See how much that helps when the sun and wind stop.',
                next: 'Use Compare to put all of them next to each other.'
            },
            compare: {
                title: 'Compare Them Side By Side',
                instruction: 'Look at the power, the pollution and how steady each one is all together, rather than one at a time.',
                next: 'Proceed to Checkpoint and answer before using any reveal toggle.'
            },
            checkpoint: {
                title: 'Answer Before Reveal',
                instruction: 'Say what you think will happen first. Use Reveal Hydro only after you have chosen an answer.',
                next: 'Finish in Discovery and Complete for the Big Idea summary.'
            },
            discovery: {
                title: 'Consolidate The Pattern',
                instruction: 'Capture the key idea: different clean sources can cover for each other\'s weak points.',
                next: 'Use Complete for final cross-disciplinary wrap-up.'
            },
            complete: {
                title: 'Wrap-Up',
                instruction: 'See how this joins up with C10, which follows where the pollution goes, and B10, which follows the living things.',
                next: 'Revisit any scenario from controls if you want to stress-test assumptions.'
            }
        };
        return p10Guides[phase] || p10Guides.intro;
    }

    if (lesson.id === 'c10') {
        const c10Guides: Record<string, WalkthroughGuide> = {
            intro: {
                title: 'Start The Air Pollution Story',
                instruction: 'Begin with the Intro and then move to CO2 Sources to see where atmospheric pollution comes from.',
                next: 'Switch to Greenhouse, then Warming, to follow those gases to a hotter world.'
            },
            co2_sources: {
                title: 'Track Pollution Sources',
                instruction: 'Look at the factories and the traffic, then watch how what they give off builds up year after year.',
                next: 'Move to Greenhouse to see how those gases trap heat.'
            },
            greenhouse: {
                title: 'Understand Heat Trapping',
                instruction: 'Watch the sunlight coming in and the heat trying to get back out, and you will see why these gases matter.',
                next: 'Go to Warming and then Acid Rain to see downstream effects.'
            },
            warming: {
                title: 'Follow Global Effects',
                instruction: 'Watch the temperature climb and the living things begin to struggle, then try the cleaner choices instead.',
                next: 'Carry on to Acid Rain and Ozone for two more things those gases do.'
            },
            acid_rain: {
                title: 'From Dirty Air To Living Things',
                instruction: 'Observe how atmospheric chemistry changes precipitation and harms soils, water, and plants.',
                next: 'Move to Ozone, then test yourself in Checkpoint.'
            },
            ozone: {
                title: 'Separate Ozone Topics',
                instruction: 'Distinguish protective upper-atmosphere ozone from harmful ground-level pollution.',
                next: 'Use Checkpoint to confirm your greenhouse understanding.'
            },
            checkpoint: {
                title: 'Predict Before Revealing',
                instruction: 'Answer the checkpoint first. Only then use the switch, to check why your answer worked.',
                next: 'Finish with Discovery or Complete for summary links to P10 and B10.'
            },
            discovery: {
                title: 'Consolidate Core Ideas',
                instruction: 'Read the concept summary and identify which pollutants map to which outcomes.',
                next: 'Use Complete to wrap and then compare with ecosystem impacts in B10.'
            },
            complete: {
                title: 'Wrap-Up',
                instruction: 'That is the chemistry side: which gases come out, and what they do to the air.',
                next: 'Revisit any scenario from controls to reinforce cause-and-effect links.'
            }
        };
        return c10Guides[phase] || c10Guides.intro;
    }

    if (lesson.id === 'b10') {
        const b10Guides: Record<string, WalkthroughGuide> = {
            intro: {
                title: 'Start With The Food Web',
                instruction: 'Begin at Intro and then Healthy Ecosystem to establish how balanced food webs function.',
                next: 'Then step through Wolves Removed and Cascade, where one change sets off the next.'
            },
            healthy_ecosystem: {
                title: 'Read The Balanced State',
                instruction: 'Identify producers, consumers, and stabilizing predator roles before introducing disturbance.',
                next: 'Switch to Wolves Removed to test what changes first.'
            },
            wolves_removed: {
                title: 'Observe First-Order Effects',
                instruction: 'Track how the deer multiply and eat the plants down -- that is the first link in the chain.',
                next: 'Move to Cascade to see how one change sets off another, and then another.'
            },
            cascade: {
                title: 'Follow The Chain Reaction',
                instruction: 'Watch how one species shift propagates across plants, soils, water systems, and other species.',
                next: 'Use Food Web and Biodiversity to see the same pattern somewhere else.'
            },
            food_web: {
                title: 'Map Interdependence',
                instruction: 'Use this to see who eats whom, and how it spreads out in a web rather than running in one straight line.',
                next: 'Continue to Biodiversity and then test with Checkpoint.'
            },
            biodiversity: {
                title: 'Interpret Stability',
                instruction: 'See how having many different kinds of living thing helps a place recover when something goes wrong.',
                next: 'Go to Checkpoint and answer before toggling the correct state.'
            },
            checkpoint: {
                title: 'Test Causal Reasoning',
                instruction: 'Predict the ecosystem outcome first, then use the correct toggle only to validate your reasoning.',
                next: 'Finish with Discovery and Complete for cross-disciplinary links.'
            },
            discovery: {
                title: 'Generalize The Principle',
                instruction: 'Capture the main rule: ecosystem stability depends on interacting species, not isolated populations.',
                next: 'Use Complete to close and then compare with C10 pollution pressures.'
            },
            complete: {
                title: 'Wrap-Up',
                instruction: 'That is the living-things side of Big Idea 10: food webs, and why variety matters.',
                next: 'Go back through any of them to see how one change ripples along the food chain.'
            }
        };
        return b10Guides[phase] || b10Guides.intro;
    }

    const base: Record<string, WalkthroughGuide> = {
        intro: {
            title: `Start ${lessonCode(lesson)} Clearly`,
            instruction: 'Start either way round: move the sliders under the picture first, or read the question on the left first.',
            next: 'Move one slider, then read how the explanation on the left describes the same change.'
        },
        checkpoint: {
            title: 'Answer the Checkpoint',
            instruction: 'Decide what you expect to happen first, then move a slider and see whether the picture agrees with you.',
            next: 'Next comes the list of what you worked out.'
        },
        discovery: {
            title: 'What You Worked Out',
            instruction: 'Match each thing you noticed in the picture to the rule written on the left.',
            next: 'Then on to the summary, or step back to try the picture again.'
        },
        complete: {
            title: 'Summary',
            instruction: 'This is the summary table. Scroll back through the conversation to reread any part that was hard.',
            next: 'Pick the next lesson from the panel on the right.'
        }
    };

    if (base[phase]) {
        return base[phase];
    }

    return {
        title: `Guide: ${lessonCode(lesson)} (${phaseLabel})`,
        instruction: 'Follow the story on the left and watch how the picture answers each choice you make.',
        next: 'Keep choosing until you reach the checkpoint and the summary.'
    };
}

const LessonWalkthroughCard = ({
    lesson,
    phase,
    showCanvasControls,
    onToggleControls,
}: {
    lesson: LessonMeta;
    phase: string;
    showCanvasControls: boolean;
    onToggleControls: () => void;
}) => {
    const guide = getWalkthroughGuide(lesson, phase);
    const task = getInteractiveTask(phase);

    return (
        <div className="m-3 mb-2 rounded-lg p-3 shadow-md border bg-white border-slate-300 text-slate-900">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky-700 mb-2">Guided Walkthrough</p>
            <p className="text-sm font-semibold mb-1 text-slate-900">{guide.title}</p>
            <p className="text-xs leading-5 text-slate-800">{guide.instruction}</p>
            <div className="mt-3 pt-3 border-t border-slate-300">
                <p className="text-[11px] font-semibold mb-1 text-slate-700">Suggested next move</p>
                <p className="text-xs leading-5 text-slate-800">{guide.next}</p>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-300">
                <p className="text-[11px] font-semibold mb-1 text-slate-700">Interactive task</p>
                <p className="text-xs leading-5 text-slate-800 mb-2">{task}</p>
                <button
                    onClick={onToggleControls}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${showCanvasControls ? 'bg-sky-100 text-sky-800 border-sky-300' : 'bg-slate-100 text-slate-700 border-slate-300'}`}
                >
                    {showCanvasControls ? 'Hide Controls' : 'Show Controls'}
                </button>
            </div>
        </div>
    );
};

const LessonDepthCard = ({ enhancement }: { enhancement: BigIdeaEnhancement }) => {
    return (
        <div className="mx-3 mb-2 rounded-lg p-3 shadow-md border bg-slate-50 border-slate-300 text-slate-900">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-violet-700 mb-2">Concept Lens</p>
            <p className="text-xs leading-5 text-slate-800">{enhancement.lens}</p>
            <div className="mt-3 pt-3 border-t border-slate-300">
                <p className="text-[11px] font-semibold mb-1 text-slate-700">Experiment Prompt</p>
                <p className="text-xs leading-5 text-slate-800">{enhancement.experiment}</p>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-300">
                <p className="text-[11px] font-semibold mb-1 text-slate-700">Vocabulary</p>
                <p className="text-xs leading-5 text-slate-800">
                    {enhancement.vocab.map((term, idx) => (
                        <span key={term}>
                            <strong>{term}</strong>
                            {idx < enhancement.vocab.length - 1 ? ', ' : ''}
                        </span>
                    ))}
                </p>
            </div>
        </div>
    );
};

const LessonControlDock = ({
    onResetVisual,
}: {
    onResetVisual: () => void;
}) => {
    return (
        <div
            data-lab-controls="true"
            className="absolute left-3 bottom-3 z-10 bg-white border border-slate-300 rounded-lg p-3 shadow-md text-slate-900"
        >
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600 mb-2">Lab Controls</p>
            <button
                onClick={onResetVisual}
                className="px-3 py-1.5 rounded-md text-xs font-semibold border border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
            >
                Reset Visual
            </button>
        </div>
    );
};

/** Generic visual panel that renders based on SET_VISUAL state */
const VisualPanel = ({ state, lesson }: { state: Record<string, unknown>; lesson: LessonMeta }) => {
    const config = DISCIPLINE_CONFIG[lesson.discipline];
    const phase = (state.phase as string) || 'intro';

    return (
        <div className="flex-grow flex flex-col items-center justify-center p-8 bg-white relative overflow-hidden">
            {/* Background grid */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: 'radial-gradient(circle, #64748b 1px, transparent 1px)',
                backgroundSize: '30px 30px',
            }} />

            {/* Large lesson icon */}
            <div className="text-8xl mb-6 select-none">{lesson.icon}</div>

            {/* Phase label */}
            <div className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase border ${config.border} ${config.color} bg-white mb-4`}>
                {phase.replace(/_/g, ' ')}
            </div>

            {/* Visual state details */}
            <div className="max-w-md w-full space-y-3">
                {Object.entries(state)
                    .filter(([key]) => key !== 'phase')
                    .map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between px-4 py-2 bg-slate-100 rounded-lg border border-slate-200">
                            <span className="text-slate-500 text-sm font-mono">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                            <span className={`${config.color} text-sm font-bold`}>
                                {typeof value === 'boolean' ? (value ? '✅' : '❌') : String(value)}
                            </span>
                        </div>
                    ))
                }
            </div>

            {/* Lesson title watermark */}
            <div className="absolute bottom-4 right-4 text-slate-500 text-xs font-mono">
                {lessonCode(lesson)} — {lesson.title}
            </div>
        </div>
    );
};

export const LessonShell = () => {
    const { lessonId: rawLessonId } = useParams<{ lessonId: string }>();
    const lessonId = (rawLessonId || '').toLowerCase();
    // Big Idea 33+ labs are resolved from a map instead of the ternary chain below.
    const ExtendedLab = EXTENDED_LAB_COMPONENTS[lessonId];
    const [visualState, setVisualState] = useState<Record<string, unknown>>({ phase: 'intro' });
    const [showCanvasControls, setShowCanvasControls] = useState(true);

    // Reset visual state when navigating between lessons
    useEffect(() => {
        setVisualState({ phase: 'intro' });
        setShowCanvasControls(true);
    }, [lessonId]);

    const lesson = useMemo(() => LESSON_REGISTRY.find(l => l.id === lessonId), [lessonId]);
    // Each level is its own running order: Level 1 chains through Level 1, and
    // Level 2 through Level 2. Finishing b50 therefore does not spill into the
    // Level 2 track, and a Level 2 lesson still gets a Next within its own.
    const flow = useMemo(() => {
        const currentLevel = LESSON_REGISTRY.find(l => l.id === lessonId)?.level ?? 1;
        const list = LESSON_REGISTRY.filter(l => (l.level ?? 1) === currentLevel);
        // Level 1's registry order is curated, so leave it alone. Level 2 is
        // sorted by Big Idea and then physics -> chemistry -> biology, so the
        // track reads in order no matter when an entry happened to be added.
        if (currentLevel === 1) return list;
        const rank: Record<string, number> = { physics: 0, chemistry: 1, biology: 2 };
        return [...list].sort(
            (a, b) => a.bigIdea - b.bigIdea || (rank[a.discipline] ?? 0) - (rank[b.discipline] ?? 0)
        );
    }, [lessonId]);
    const nextLesson = useMemo(() => {
        const idx = flow.findIndex(l => l.id === lessonId);
        return idx >= 0 && idx < flow.length - 1 ? flow[idx + 1] : undefined;
    }, [flow, lessonId]);
    const scriptFactory = lessonId ? LESSON_SCRIPTS[lessonId] : undefined;

    const script = useMemo(() => {
        if (!scriptFactory) return { root: { id: 'root', speaker: 'AI' as const, content: 'Lesson not found.', options: [] } };
        return scriptFactory();
    }, [scriptFactory]);

    const handleSimAction = useCallback((action: SimAction) => {
        if (action.type === 'SET_VISUAL') {
            setVisualState(prev => ({ ...prev, ...action.payload }));
        }
    }, []);

    // Allow interactive controls (sliders, etc.) to update visual state
    const handleSliderChange = useCallback((key: string, value: unknown) => {
        setVisualState(prev => ({ ...prev, [key]: value }));
    }, []);

    const handleResetVisual = useCallback(() => {
        setVisualState({ phase: 'intro' });
    }, []);

    const { currentNode, history, handleOptionSelect, rewindTo } = useDialogEngine({
        script,
        onSimAction: handleSimAction,
        isReady: true,
        resetKey: lessonId,
    });

    useEffect(() => {
        const shouldNormalizeVisual = LEVEL1_NORMALIZATION_ENABLED && !!lesson && lesson.bigIdea >= 21;
        if (!shouldNormalizeVisual) return;

        const normalizeLevel1Ui = () => {
            const phaseLabel = ((visualState.phase as string) || 'intro').replace(/_/g, ' ');
            const grids = Array.from(
                document.querySelectorAll<HTMLElement>('.sciverse-visual-host .grid.md\\:grid-cols-2')
            );

            grids.forEach(grid => {
                const infoPanel = grid.children[1] as HTMLElement | undefined;
                if (!infoPanel || infoPanel.hasAttribute('data-lab-controls')) return;

                infoPanel.className = 'bg-white border border-slate-200 rounded-xl p-4 text-xs text-slate-700 overflow-y-auto pr-2';
                infoPanel.setAttribute('data-level1-normalized-info', 'true');

                const makeLine = (text: string, className?: string) => {
                    const p = document.createElement('p');
                    p.textContent = text;
                    if (className) p.className = className;
                    return p;
                };

                infoPanel.replaceChildren(
                    makeLine(`Phase: ${phaseLabel} (starts at intro)`, 'mb-2 text-slate-600'),
                    makeLine(`Level 1 focus for ${lessonCode(lesson)}: understand one clear cause-and-effect pattern.`),
                    makeLine('Use simple observation: adjust one control, watch one visible change, then explain it in one sentence.', 'mt-2'),
                    makeLine('What To Do', 'mt-3 pt-3 border-t border-slate-200 text-[11px] uppercase tracking-wider font-semibold text-slate-500'),
                    makeLine('1. Move one control slowly and watch the visual response.'),
                    makeLine('2. Compare before and after in terms of direction, size, or timing.'),
                    makeLine('3. Confirm your idea with the checkpoint question.'),
                    makeLine('Learning Goal', 'mt-3 pt-3 border-t border-slate-200 text-[11px] uppercase tracking-wider font-semibold text-slate-500'),
                    makeLine('Build pattern recognition first. Deeper tradeoffs and edge cases are reserved for Level 2.')
                );
            });

            const controlPanels = Array.from(
                document.querySelectorAll<HTMLElement>('.sciverse-visual-host [data-lab-controls="true"]')
            );

            controlPanels.forEach(panel => {
                let heading = Array.from(panel.querySelectorAll<HTMLElement>('p,h3,h4,h5'))
                    .find(el => /control/i.test(el.textContent ?? ''));

                if (!heading) {
                    heading = document.createElement('p');
                    panel.prepend(heading);
                }
                heading.textContent = 'Lab Controls';
                heading.classList.add('level1-controls-heading');

                if (!panel.querySelector('.level1-controls-hint')) {
                    const hint = document.createElement('p');
                    hint.className = 'level1-controls-hint';
                    hint.textContent = 'Adjust one control at a time, then observe what changes.';
                    heading.insertAdjacentElement('afterend', hint);
                }

                const sliders = Array.from(panel.querySelectorAll<HTMLInputElement>('input[type="range"]'));
                sliders.forEach((slider, idx) => {
                    const show = showCanvasControls && idx < LEVEL1_MAX_VISIBLE_CONTROLS;
                    slider.style.display = show ? '' : 'none';

                    const label = slider.previousElementSibling as HTMLElement | null;
                    if (label && (label.tagName === 'LABEL' || label.tagName === 'P')) {
                        label.style.display = show ? '' : 'none';
                    }
                });
            });
        };

        normalizeLevel1Ui();
        const observer = new MutationObserver(() => normalizeLevel1Ui());
        const host = document.querySelector('.sciverse-visual-host');
        if (host) {
            observer.observe(host, { childList: true, subtree: true });
        }

        return () => observer.disconnect();
    }, [lesson, lessonId, visualState.phase, showCanvasControls, currentNode?.id]);

    const prevLesson = useMemo(() => {
        const idx = flow.findIndex(l => l.id === lessonId);
        return idx > 0 ? flow[idx - 1] : undefined;
    }, [flow, lessonId]);

    if (!lesson || !scriptFactory) {
        return (
            <div className="min-h-screen bg-white text-slate-900 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-2xl mb-4">Lesson not found</p>
                    <Link to="/projects/science-lab" className="text-indigo-600 hover:underline">← Back to Sciverse</Link>
                </div>
            </div>
        );
    }

    const config = DISCIPLINE_CONFIG[lesson.discipline];
    const DisciplineIcon = config.icon;
    const phase = (visualState.phase as string) || 'intro';
    const showShellGuide = false;
    const enhancement = showShellGuide ? BIG_IDEA_ENHANCEMENTS[lesson.bigIdea] : undefined;

    return (
        <div className="flex flex-col h-screen bg-white text-slate-900 overflow-hidden font-mono">
            {/* Top Bar */}
            <div className="h-14 border-b border-slate-200 bg-white/90 backdrop-blur flex items-center px-4 gap-3 z-20">
                <Link to="/projects/science-lab" className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                    <ArrowLeft size={18} />
                </Link>
                <DisciplineIcon size={16} className={config.color} />
                <span className={`text-xs font-bold tracking-widest uppercase ${config.color}`}>
                    {lessonCode(lesson)}
                </span>
                <div className="h-4 w-px bg-slate-300" />
                <span className="text-sm text-slate-900 font-medium">{lesson.title}</span>
                <span className="text-xs text-slate-600 hidden md:inline">— {lesson.subtitle}</span>
                <div className="ml-auto">
                    <button
                        onClick={() => setShowCanvasControls(v => !v)}
                        className={`mr-3 px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${showCanvasControls ? 'bg-sky-50 text-sky-700 border-sky-300' : 'bg-slate-100 text-slate-600 border-slate-300'}`}
                    >
                        Controls: {showCanvasControls ? 'On' : 'Off'}
                    </button>
                    <span className="text-xs text-slate-500">Big Idea {lesson.bigIdea}: {lesson.bigIdeaTitle}</span>
                </div>
            </div>

            <style>{`
                .sciverse-visual-host.controls-hidden [data-lab-controls="true"] {
                    display: none !important;
                }

                .sciverse-visual-host [data-lab-controls="true"] {
                    background: #ffffff !important;
                    color: #0f172a !important;
                    border-color: #cbd5e1 !important;
                    box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08) !important;
                    backdrop-filter: none !important;
                }

                .sciverse-visual-host [data-lab-controls="true"] p,
                .sciverse-visual-host [data-lab-controls="true"] label,
                .sciverse-visual-host [data-lab-controls="true"] span,
                .sciverse-visual-host [data-lab-controls="true"] div,
                .sciverse-visual-host [data-lab-controls="true"] strong {
                    color: #334155 !important;
                }

                .sciverse-visual-host [data-lab-controls="true"] button:not([data-color-swatch]) {
                    color: #0f172a !important;
                    border-color: #cbd5e1 !important;
                    background: #f8fafc !important;
                }

                .sciverse-visual-host .level1-controls-heading {
                    font-size: 10px !important;
                    font-weight: 700 !important;
                    text-transform: uppercase !important;
                    letter-spacing: 0.08em !important;
                    margin-bottom: 2px !important;
                    color: #334155 !important;
                }

                .sciverse-visual-host .level1-controls-hint {
                    font-size: 10px !important;
                    line-height: 1.35 !important;
                    margin: 0 0 8px 0 !important;
                    color: #475569 !important;
                }
            `}</style>

            {/* Main content area */}
            <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
                {/* Left: Visual Panel — lesson-specific or generic */}
                <div className={`sciverse-visual-host flex-grow min-h-0 flex flex-col overflow-hidden ${showCanvasControls ? 'controls-visible' : 'controls-hidden'}`} style={{ minHeight: '400px' }}>
                    {showShellGuide && (
                        <LessonWalkthroughCard
                            lesson={lesson}
                            phase={phase}
                            showCanvasControls={showCanvasControls}
                            onToggleControls={() => setShowCanvasControls(v => !v)}
                        />
                    )}

                    {enhancement && <LessonDepthCard enhancement={enhancement} />}

                    {/* The dock is for a lesson whose visual has no controls of its own.
                        Every LabCanvas lab draws its own panel, so the test is derived
                        from the lab map rather than read off the hand-kept list below --
                        that list had fallen six labs behind, and the dock was landing on
                        top of their meters. A derived test cannot fall behind. */}
                    {!LESSONS_WITH_NATIVE_CONTROLS.has(lesson.id) && !ExtendedLab && (
                        <LessonControlDock onResetVisual={handleResetVisual} />
                    )}

                    <div className="flex-grow relative min-h-0 flex">
                    {ExtendedLab ? (
                        <ExtendedLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p1' ? (
                        <P1CrateLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c1' ? (
                        <C1ParticleLab state={visualState} onSliderChange={(temp) => handleSliderChange('temperature', temp)} />
                    ) : lessonId === 'b1' ? (
                        <B1MuscleLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p2' ? (
                        <P2StatesLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c2' ? (
                        <C2AtomsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b2' ? (
                        <B2CellsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p3' ? (
                        <P3EnergyRampLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c3' ? (
                        <C3ReactionsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b3' ? (
                        <B3FoodChainLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p4' ? (
                        <P4SoundWavesLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c4' ? (
                        <C4LightColorLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b4' ? (
                        <B4SensesLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p5' ? (
                        <P5LeversLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c5' ? (
                        <C5DissolvingLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b5' ? (
                        <B5HomeostasisLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p6' ? (
                        <P6DensityLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c6' ? (
                        <C6MixturesLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b6' ? (
                        <B6FishLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p7' ? (
                        <P7CircuitsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c7' ? (
                        <C7BatteryLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b7' ? (
                        <B7NerveLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p8' ? (
                        <P8HeatLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c8' ? (
                        <C8WaterCycleLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b8' ? (
                        <B8AdaptationsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p9' ? (
                        <P9MeasuringLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c9' ? (
                        <C9NutrientsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b9' ? (
                        <B9CellDivisionLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p10' ? (
                        <P10EnergyLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c10' ? (
                        <C10PollutionLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b10' ? (
                        <B10EcosystemsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p11' ? (
                        <P11BloodPressureLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c11' ? (
                        <C11AcidsBasesLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b11' ? (
                        <B11ImmuneLab state={visualState} />
                    ) : lessonId === 'p12' ? (
                        <P12GravityLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c12' ? (
                        <C12PeriodicTableLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b12' ? (
                        <B12NaturalSelectionLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p13' ? (
                        <P13GearsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c13' ? (
                        <C13PolymersLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b13' ? (
                        <B13PhotosynthesisLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p14' ? (
                        <P14WavesLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c14' ? (
                        <C14BondingLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b14' ? (
                        <B14DNALab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p15' ? (
                        <P15PendulumLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c15' ? (
                        <C15EquilibriumLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b15' ? (
                        <B15PredatorPreyLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p16' ? (
                        <P16MagnetNavigationLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c16' ? (
                        <C16MagneticMaterialsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b16' ? (
                        <B16AnimalMagneticSensingLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p17' ? (
                        <P17StructuresStandingLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c17' ? (
                        <C17ConstructionMaterialsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b17' ? (
                        <B17BoneStructureStrengthLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p18' ? (
                        <P18RiversShapeLandLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c18' ? (
                        <C18DissolvedMineralsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b18' ? (
                        <B18RiverHabitatsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p19' ? (
                        <P19SoilSupportsLifeLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c19' ? (
                        <C19SoilChemistryLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b19' ? (
                        <B19SoilBiodiversityLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p20' ? (
                        <P20LensesVisionLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c20' ? (
                        <C20OpticalMaterialsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b20' ? (
                        <B20EyeFocusingLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p21' ? (
                        <P21TidalCyclesLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c21' ? (
                        <C21CarbonCycleLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b21' ? (
                        <B21RespirationCycleLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p22' ? (
                        <P22SeismicWavesLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c22' ? (
                        <C22SpectroscopyLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b22' ? (
                        <B22UltrasoundLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p23' ? (
                        <P23StressFractureLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c23' ? (
                        <C23CorrosionLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b23' ? (
                        <B23WoundHealingLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p24' ? (
                        <P24FlowNetworksLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c24' ? (
                        <C24ReactionNetworkLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b24' ? (
                        <B24VascularTransportLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p26' ? (
                        <P26WeatherLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c26' ? (
                        <C26WeatherLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b26' ? (
                        <B26WeatherLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p25' ? (
                        <P25ChaosMotionLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c25' ? (
                        <C25ChainReactionLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b25' ? (
                        <B25MutationCascadeLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p27' ? (
                        <P27DigestionPhysicsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c27' ? (
                        <C27DigestionChemistryLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b27' ? (
                        <B27DigestionBiologyLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p28' ? (
                        <P28BodySystemsPhysicsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c28' ? (
                        <C28BodySystemsChemistryLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b28' ? (
                        <B28BodySystemsBiologyLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p29' ? (
                        <P29DiseaseSpreadPhysicsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c29' ? (
                        <C29DiseaseSpreadChemistryLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b29' ? (
                        <B29DiseaseSpreadBiologyLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p30' ? (
                        <P30MedicineTransportPhysicsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c30' ? (
                        <C30MedicineChemistryLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b30' ? (
                        <B30MedicineBiologyLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p31' ? (
                        <P31WaterWastePhysicsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c31' ? (
                        <C31WaterWasteChemistryLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b31' ? (
                        <B31WaterWasteBiologyLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'p32' ? (
                        <P32AirQualityPhysicsLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'c32' ? (
                        <C32AirQualityChemistryLab state={visualState} onStateChange={handleSliderChange} />
                    ) : lessonId === 'b32' ? (
                        <B32AirQualityBiologyLab state={visualState} onStateChange={handleSliderChange} />
                    ) : (
                        <VisualPanel state={visualState} lesson={lesson} />
                    )}

                    </div>
                </div>

                {/* Right: Socratic Chat */}
                <div className="w-full lg:w-[400px] h-[50vh] lg:h-full flex-shrink-0 z-10 shadow-xl border-l border-slate-200">
                    <SocraticChat
                        currentNode={currentNode}
                        history={history}
                        onOptionSelect={handleOptionSelect}
                        onRewindTo={rewindTo}
                        lesson={lesson}
                        nextLesson={nextLesson}
                        prevLesson={prevLesson}
                    />
                </div>
            </div>
        </div>
    );
};

