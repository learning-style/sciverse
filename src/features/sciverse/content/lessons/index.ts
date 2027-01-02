import { DialogNode, LessonMeta } from '../../types';
import {
    LEVEL1_FLOW_NODE_IDS,
    LEVEL1_LABELS,
    LEVEL1_NORMALIZATION_ENABLED,
} from '../level1Standard';

// --- Lesson Script Imports ---
import { getP1Script } from './p1-push-pull-slide';
import { getC1Script } from './c1-particles-move';
import { getB1Script } from './b1-muscles-bones';
import { getP2Script } from './p2-states-of-matter';
import { getC2Script } from './c2-atoms-molecules';
import { getB2Script } from './b2-cells';
import { getP3Script } from './p3-energy-ramp';
import { getC3Script } from './c3-chemical-reactions';
import { getB3Script } from './b3-food-chains';
import { getP4Script } from './p4-sound-waves';
import { getC4Script } from './c4-light-color';
import { getB4Script } from './b4-senses';
import { getP5Script } from './p5-levers-balance';
import { getC5Script } from './c5-dissolving';
import { getB5Script } from './b5-homeostasis';
import { getP6Script } from './p6-density-buoyancy';
import { getC6Script } from './c6-mixtures-separation';
import { getB6Script } from './b6-fish-breathing';
import { getP7Script } from './p7-circuits';
import { getC7Script } from './c7-batteries';
import { getB7Script } from './b7-nerve-signals';
import { getP8Script } from './p8-heat-transfer';
import { getC8Script } from './c8-water-cycle';
import { getB8Script } from './b8-animal-adaptations';
import { getP9Script } from './p9-measuring-change';
import { getC9Script } from './c9-nutrients';
import { getB9Script } from './b9-cell-division';
import { getP10Script } from './p10-renewable-energy';
import { getC10Script } from './c10-air-pollution';
import { getB10Script } from './b10-ecosystems';
import { getP11Script } from './p11-blood-pressure';
import { getC11Script } from './c11-acids-bases';
import { getB11Script } from './b11-immune-system';
import { getP12Script } from './p12-gravity-orbits';
import { getC12Script } from './c12-periodic-table';
import { getB12Script } from './b12-natural-selection';
import { getP13Script } from './p13-gears-pulleys';
import { getC13Script } from './c13-polymers';
import { getB13Script } from './b13-photosynthesis';
import { getP14Script } from './p14-waves-signals';
import { getC14Script } from './c14-chemical-bonding';
import { getB14Script } from './b14-dna-genetics';
import { getP15Script } from './p15-pendulum';
import { getC15Script } from './c15-equilibrium';
import { getB15Script } from './b15-predator-prey';
import { getP16Script } from './p16-magnets-navigation';
import { getC16Script } from './c16-magnetic-materials';
import { getB16Script } from './b16-animal-magnetic-sensing';
import { getP17Script } from './p17-structures-standing';
import { getC17Script } from './c17-construction-materials';
import { getB17Script } from './b17-bone-structure-strength';
import { getP18Script } from './p18-rivers-shape-land';
import { getC18Script } from './c18-dissolved-minerals';
import { getB18Script } from './b18-river-habitats';
import { getP19Script } from './p19-soil-supports-life';
import { getC19Script } from './c19-soil-chemistry';
import { getB19Script } from './b19-soil-biodiversity';
import { getP20Script } from './p20-lenses-change-vision';
import { getC20Script } from './c20-optical-materials';
import { getB20Script } from './b20-eye-focusing';
import { getP21Script } from './p21-tidal-cycles';
import { getC21Script } from './c21-carbon-cycle';
import { getB21Script } from './b21-respiration-cycle';
import { getP22Script } from './p22-seismic-waves';
import { getC22Script } from './c22-spectroscopy';
import { getB22Script } from './b22-ultrasound-imaging';
import { getP23Script } from './p23-stress-fracture';
import { getC23Script } from './c23-corrosion-protection';
import { getB23Script } from './b23-wound-healing';
import { getP24Script } from './p24-flow-networks';
import { getC24Script } from './c24-reaction-networks';
import { getB24Script } from './b24-vascular-transport';
import { getP25Script } from './p25-chaos-motion';
import { getC25Script } from './c25-chain-reactions';
import { getB25Script } from './b25-mutation-cascades';
import { getP26Script } from './p26-weather-lab';
import { getC26Script } from './c26-weather-lab';
import { getB26Script } from './b26-weather-lab';
import { getP27Script } from './p27-digestion-physics';
import { getC27Script } from './c27-digestion-chemistry';
import { getB27Script } from './b27-digestion-biology';
import { getP28Script } from './p28-body-systems-physics';
import { getC28Script } from './c28-body-systems-chemistry';
import { getB28Script } from './b28-body-systems-biology';
import { getP29Script } from './p29-disease-spread-physics';
import { getC29Script } from './c29-disease-spread-chemistry';
import { getB29Script } from './b29-disease-spread-biology';
import { getP30Script } from './p30-medicine-transport-physics';
import { getC30Script } from './c30-medicine-chemistry';
import { getB30Script } from './b30-medicine-biology';
import { getP31Script } from './p31-water-waste-physics';
import { getC31Script } from './c31-water-waste-chemistry';
import { getB31Script } from './b31-water-waste-biology';
import { getP32Script } from './p32-air-quality-physics';
import { getC32Script } from './c32-air-quality-chemistry';
import { getB32Script } from './b32-air-quality-biology';
import { getP33Script } from './p33-energy-flow-physics';
import { getC33Script } from './c33-nutrient-cycling';
import { getB33Script } from './b33-ecosystem-services';
import { getP34Script } from './p34-irrigation-physics';
import { getC34Script } from './c34-fertilizer-chemistry';
import { getB34Script } from './b34-farm-biology';
import { getP35Script } from './p35-waste-sorting-physics';
import { getC35Script } from './c35-recycling-chemistry';
import { getB35Script } from './b35-composting-biology';
import { getP36Script } from './p36-filtration-physics';
import { getC36Script } from './c36-water-purification-chemistry';
import { getB36Script } from './b36-water-safety-biology';
import { getP37Script } from './p37-energy-storage-physics';
import { getC37Script } from './c37-battery-chemistry';
import { getB37Script } from './b37-energy-storage-biology';
import { getP38Script } from './p38-feedback-loops-physics';
import { getC38Script } from './c38-sensor-materials-chemistry';
import { getB38Script } from './b38-biological-sensing';
import { getP39Script } from './p39-binary-logic-physics';
import { getC39Script } from './c39-semiconductor-chemistry';
import { getB39Script } from './b39-neural-logic-biology';
import { getP40Script } from './p40-measurement-uncertainty';
import { getC40Script } from './c40-experimental-controls';
import { getB40Script } from './b40-evidence-biology';
import { getP41Script } from './p41-randomness-statistics';
import { getC41Script } from './c41-collision-probability';
import { getB41Script } from './b41-genetics-probability';
import { getP42Script } from './p42-force-momentum';
import { getC42Script } from './c42-hydration-electrolytes';
import { getB42Script } from './b42-muscle-recovery';
import { getP43Script } from './p43-impact-reduction';
import { getC43Script } from './c43-protective-materials';
import { getB43Script } from './b43-human-factors';
import { getP44Script } from './p44-hardness-toughness';
import { getC44Script } from './c44-structure-properties';
import { getB44Script } from './b44-natural-materials';
import { getP45Script } from './p45-sound-intensity';
import { getC45Script } from './c45-acoustic-materials';
import { getB45Script } from './b45-hearing-health';
import { getP46Script } from './p46-light-mixing';
import { getC46Script } from './c46-pigment-fading';
import { getB46Script } from './b46-colour-vision';
import { getP47Script } from './p47-territory-space';
import { getC47Script } from './c47-chemical-cues';
import { getB47Script } from './b47-niches-coexistence';
import { getP48Script } from './p48-sampling-cameras';
import { getC48Script } from './c48-water-traces';
import { getB48Script } from './b48-trends-over-time';
import { getP49Script } from './p49-cost-of-digging';
import { getC49Script } from './c49-rock-to-metal';
import { getB49Script } from './b49-healing-the-land';
import { getP50Script } from './p50-orbit-height';
import { getC50Script } from './c50-built-for-space';
import { getB50Script } from './b50-life-from-space';
import { getL2P1Script } from './l2p1-force-mass-acceleration';
import { getL2C1Script } from './l2c1-specific-heat';
import { getL2B1Script } from './l2b1-lever-in-your-arm';
import { getL2P33Script } from './l2p33-energy-pyramid';
import { getL2C33Script } from './l2c33-carbon-budget';
import { getL2B33Script } from './l2b33-backup-maths';
import { getL2P49Script } from './l2p49-energy-cost-of-metal';
import { getL3P1Script } from './l3p1-forces-on-a-slope';
import { getL3C1Script } from './l3c1-latent-heat';
import { getL3B1Script } from './l3b1-body-as-engine';
import { getL2P2Script } from './l2p2-density-identity';
import { getL2C2Script } from './l2c2-formula-mass';
import { getL2B2Script } from './l2b2-surface-area-volume';
import { getL3P2Script } from './l3p2-gas-laws';
import { getL3C2Script } from './l3c2-the-mole';
import { getL3B2Script } from './l3b2-diffusion-limit';
import { getL2P3Script } from './l2p3-energy-conservation';
import { getL2C3Script } from './l2c3-measuring-reaction-energy';
import { getL2B3Script } from './l2b3-sunlight-captured';
import { getL3P3Script } from './l3p3-heat-engine-ceiling';
import { getL3C3Script } from './l3c3-bond-energies';
import { getL3B3Script } from './l3b3-atp-small-change';
import { getL2P4Script } from './l2p4-wave-equation';
import { getL2C4Script } from './l2c4-light-frequency';
import { getL2B4Script } from './l2b4-weber-fraction';
import { getL3P4Script } from './l3p4-speed-of-sound';
import { getL3C4Script } from './l3c4-sky-scattering';
import { getL3B4Script } from './l3b4-log-senses';
import { getL2P5Script } from './l2p5-lever-work';
import { getL2C5Script } from './l2c5-henry-law';
import { getL2B5Script } from './l2b5-sweat-budget';
import { getL3P5Script } from './l3p5-self-locking-jack';
import { getL3C5Script } from './l3c5-heat-of-dissolving';
import { getL3B5Script } from './l3b5-the-gland-and-the-air';
import { getL2P6Script } from './l2p6-fraction-submerged';
import { getL2C6Script } from './l2c6-float-sink-sorting';
import { getL2B6Script } from './l2b6-swim-bladder';
import { getL3P6Script } from './l3p6-buoyancy-from-pressure';
import { getL3C6Script } from './l3c6-seawater-layers';
import { getL3B6Script } from './l3b6-the-sac-that-cannot-hold-still';
import { getL2P7Script } from './l2p7-ohms-law';
import { getL2C7Script } from './l2c7-electrode-potentials';
import { getL2B7Script } from './l2b7-electric-eel';
import { getL3P7Script } from './l3p7-internal-resistance';
import { getL3C7Script } from './l3c7-nernst-battery';
import { getL3B7Script } from './l3b7-nerve-battery';
import { getL2P8Script } from './l2p8-heat-flow';
import { getL2C8Script } from './l2c8-dew-point';
import { getL2B8Script } from './l2b8-fox-heat-budget';
import { getL3P8Script } from './l3p8-double-glazing';
import { getL3C8Script } from './l3c8-cloud-base';
import { getL3B8Script } from './l3b8-countercurrent-paws';
import { getL2P9Script } from './l2p9-percentage-growth';
import { getL2C9Script } from './l2c9-fertiliser-label';
import { getL2B9Script } from './l2b9-cell-doublings';
import { getL3P9Script } from './l3p9-s-curve';
import { getL3C9Script } from './l3c9-oxide-numbers';
import { getL3B9Script } from './l3b9-cell-cycle-timing';
import { getL2P10Script } from './l2p10-solar-panels';
import { getL2C10Script } from './l2c10-carbon-dioxide-mass';
import { getL2B10Script } from './l2b10-diversity-index';
import { getL3P10Script } from './l3p10-wind-power';
import { getL3C10Script } from './l3c10-airborne-fraction';
import { getL3B10Script } from './l3b10-species-area';
import { getL2P11Script } from './l2p11-pressure-column';
import { getL2C11Script } from './l2c11-ph-tens';
import { getL2B11Script } from './l2b11-vaccine-effectiveness';
import { getL3P11Script } from './l3p11-flow-resistance';
import { getL3C11Script } from './l3c11-blood-buffer';
import { getL3B11Script } from './l3b11-the-shape-you-already-had';
import { getL2P12Script } from './l2p12-inverse-square';
import { getL2C12Script } from './l2c12-missing-element';
import { getL2B12Script } from './l2b12-trait-spread';
import { getL3P12Script } from './l3p12-orbit-speed';
import { getL3C12Script } from './l3c12-shell-rule';
import { getL3B12Script } from './l3b12-selection-odds';
import { getL2P13Script } from './l2p13-gear-ratio';
import { getL2C13Script } from './l2c13-chain-length';
import { getL2B13Script } from './l2b13-stomata-tradeoff';
import { getL3P13Script } from './l3p13-gear-train';
import { getL3C13Script } from './l3c13-crystallinity';
import { getL3B13Script } from './l3b13-stomatal-optimum';
import { getL2P14Script } from './l2p14-bits-and-rate';
import { getL2C14Script } from './l2c14-electronegativity';
import { getL2B14Script } from './l2b14-genetic-code-size';
import { getL3P14Script } from './l3p14-sampling';
import { getL3C14Script } from './l3c14-molecular-polarity';
import { getL3B14Script } from './l3b14-copying-mistakes';
import { getL2P15Script } from './l2p15-pendulum-period';
import { getL2C15Script } from './l2c15-which-way-shifts';
import { getL2B15Script } from './l2b15-balance-point';
import { getL3P15Script } from './l3p15-swing-size';
import { getL3C15Script } from './l3c15-powers-and-ice';
import { getL3B15Script } from './l3b15-the-ceiling-a-body-sets';
import { getL2P16Script } from './l2p16-how-far-off-north';
import { getL2C16Script } from './l2c16-curie-point';
import { getL2B16Script } from './l2b16-two-cues';
import { getL2P17Script } from './l2p17-how-much-can-it-carry';
import { getL2C17Script } from './l2c17-how-much-steel';
import { getL2B17Script } from './l2b17-why-bones-are-hollow';
import { getL3P17Script } from './l3p17-when-columns-bend';
import { getL3C17Script } from './l3c17-why-steel';
import { getL3B17Script } from './l3b17-the-fourth-power';
import { getL2P18Script } from './l2p18-how-much-water-goes-past';
import { getL2C18Script } from './l2c18-how-much-rock-leaves';
import { getL2B18Script } from './l2b18-enough-oxygen-to-breathe';
import { getL3P18Script } from './l3p18-why-the-outside-of-the-bend';
import { getL3C18Script } from './l3c18-why-flood-water-is-not-diluted';
import { getL3B18Script } from './l3b18-both-ends-of-the-squeeze';
import { getL2P19Script } from './l2p19-will-the-rain-soak-in';
import { getL2C19Script } from './l2c19-how-much-fertiliser-is-wasted';
import { getL2B19Script } from './l2b19-how-much-dead-leaf-piles-up';
import { getL3P19Script } from './l3p19-why-the-ground-stops-drinking';
import { getL3C19Script } from './l3c19-why-nitrate-is-the-one-that-leaves';
import { getL3B19Script } from './l3b19-water-and-air-share-the-spaces';
import { getL2P20Script } from './l2p20-how-strong-is-that-lens';
import { getL2C20Script } from './l2c20-thinner-but-heavier';
import { getL2B20Script } from './l2b20-when-will-you-need-reading-glasses';
import { getL3P20Script } from './l3p20-why-a-lens-is-fat-in-the-middle';
import { getL3C20Script } from './l3c20-the-price-of-thin';
import { getL3B20Script } from './l3b20-why-it-feels-sudden';
import { getL2P21Script } from './l2p21-when-is-the-next-high-tide';
import { getL2C21Script } from './l2c21-how-long-does-a-carbon-atom-stay';
import { getL2B21Script } from './l2b21-how-much-head-start';
import { getL3P21Script } from './l3p21-why-the-sun-raises-a-smaller-tide';
import { getL3C21Script } from './l3c21-why-the-excess-outlasts-the-atom';
import { getL3B21Script } from './l3b21-a-small-store-is-a-fast-sensor';
import { getL2P22Script } from './l2p22-how-far-away-was-the-quake';
import { getL2C22Script } from './l2c22-which-element-is-it';
import { getL2B22Script } from './l2b22-how-deep-and-how-fine';
import { getL3P22Script } from './l3p22-what-the-missing-waves-proved';
import { getL3C22Script } from './l3c22-where-the-lines-come-from';
import { getL3B22Script } from './l3b22-why-there-is-an-echo-at-all';
import { getL2P23Script } from './l2p23-how-many-bends-before-it-snaps';
import { getL2C23Script } from './l2c23-how-long-will-the-zinc-last';
import { getL2B23Script } from './l2b23-round-or-a-line';
import { getL3P23Script } from './l3p23-why-a-scratch-does-not-break-a-girder';
import { getL3C23Script } from './l3c23-why-a-scratch-in-the-zinc-does-not-matter';
import { getL3B23Script } from './l3b23-why-the-edge-does-the-work';
import { getL2P24Script } from './l2p24-which-pipe-should-the-city-replace';
import { getL2C24Script } from './l2c24-why-a-bigger-flame-is-not-a-safer-flame';
import { getL2B24Script } from './l2b24-where-the-tree-gets-stuck';
import { getL3P24Script } from './l3p24-why-the-smallest-line-is-always-reachable';
import { getL3C24Script } from './l3c24-the-product-that-forms-first';
import { getL3B24Script } from './l3b24-what-shape-is-worth-building';
import { getL2P25Script } from './l2p25-how-far-ahead-can-anyone-predict';
import { getL2C25Script } from './l2c25-one-atom-a-hundred-thousand-molecules';
import { getL2B25Script } from './l2b25-where-the-mutation-lands';
import { getL3P25Script } from './l3p25-where-the-doubling-comes-from';
import { getL3C25Script } from './l3c25-when-a-chain-hands-back-two';
import { getL3B25Script } from './l3b25-why-most-mutations-do-nothing';
import { getL2P26Script } from './l2p26-how-close-are-the-lines';
import { getL2C26Script } from './l2c26-will-it-storm-today';
import { getL2B26Script } from './l2b26-the-cricket-thermometer';
import { getL3P26Script } from './l3p26-why-the-wind-blows-along-the-lines';
import { getL3C26Script } from './l3c26-the-day-that-is-both';
import { getL3B26Script } from './l3b26-the-forecast-a-plant-can-make';
import { getL2P27Script } from './l2p27-how-long-does-food-take';
import { getL2C27Script } from './l2c27-how-many-cutters';
import { getL2B27Script } from './l2b27-why-the-tube-is-so-long';
import { getL3P27Script } from './l3p27-why-you-can-drink-upside-down';
import { getL3C27Script } from './l3c27-where-the-bond-count-comes-from';
import { getL3B27Script } from './l3b27-the-enzyme-that-cannot-leave';
import { getL2P28Script } from './l2p28-two-ways-to-pump-more';
import { getL3P28Script } from './l3p28-the-beat-that-cannot-fill';
import { getL3C28Script } from './l3c28-the-store-that-takes-no-water';
import { getL3B28Script } from './l3b28-what-a-litre-lets-go';
import { getL2C28Script } from './l2c28-no-room-in-the-blood';
import { getL2B28Script } from './l2b28-the-factor-with-no-room';
import { getL2P29Script } from './l2p29-what-a-monitor-really-tells-you';
import { getL2C29Script } from './l2c29-why-more-soap-does-not-help';
import { getL2B29Script } from './l2b29-the-days-before-you-know';
import { getL3P29Script } from './l3p29-how-far-the-jet-still-matters';
import { getL3C29Script } from './l3c29-the-twenty-seconds';
import { getL3B29Script } from './l3b29-the-curve-behind-the-share';
import { getL2P30Script } from './l2p30-what-arrives-is-not-what-you-swallowed';
import { getL2C30Script } from './l2c30-a-coating-that-knows-where-it-is';
import { getL2B30Script } from './l2b30-the-wrong-lock-fits-too';
import { getL3P30Script } from './l3p30-the-volume-that-cannot-exist';
import { getL3C30Script } from './l3c30-greasy-going-in-watery-coming-out';
import { getL3B30Script } from './l3b30-how-many-locks-must-turn';
import { getL2P31Script } from './l2p31-the-tower-does-two-jobs';
import { getL2C31Script } from './l2c31-the-problem-is-not-the-dirt';
import { getL2B31Script } from './l2b31-how-many-germs-does-it-take';
import { getL3P31Script } from './l3p31-a-sewer-cannot-climb';
import { getL3C31Script } from './l3c31-when-the-oxygen-runs-out';
import { getL3B31Script } from './l3b31-the-life-is-on-the-wall';
import { getL2P32Script } from './l2p32-nothing-wins-the-contest';
import { getL2C32Script } from './l2c32-the-peak-is-not-where-the-smoke-is';
import { getL2B32Script } from './l2b32-the-escalator-that-stops';
import { getL3P32Script } from './l3p32-the-hardest-size-to-catch';
import { getL3C32Script } from './l3c32-the-cycle-that-makes-nothing';
import { getL3B32Script } from './l3b32-the-damage-is-the-repair';
import { getL3P33Script } from './l3p33-where-the-rest-goes';
import { getL3C33Script } from './l3c33-the-element-that-runs-out';
import { getL3B33Script } from './l3b33-different-beats-many';
import { getL2P34Script } from './l2p34-water-in-millimetres';
import { getL2C34Script } from './l2c34-the-salt-left-behind';
import { getL2B34Script } from './l2b34-when-not-to-spray';
import { getL3P34Script } from './l3p34-a-fields-water-from-the-sun';
import { getL3C34Script } from './l3c34-a-valley-of-farms-on-one-river';
import { getL3B34Script } from './l3b34-aphids-and-what-eats-them';
import { getL2P35Script } from './l2p35-pure-enough-to-sell';
import { getL2C35Script } from './l2c35-the-separation-already-paid-for';
import { getL2B35Script } from './l2b35-why-a-small-heap-stays-cold';
import { getL3P35Script } from './l3p35-what-the-sorter-cannot-see';
import { getL3C35Script } from './l3c35-the-iron-that-will-not-leave';
import { getL3B35Script } from './l3b35-the-heap-that-cooks-its-own-workers';
import { getL3P36Script } from './l3p36-a-filter-bed-fills-up';
import { getL3C36Script } from './l3c36-a-chlorine-contact-tank';
import { getL3B36Script } from './l3b36-germs-clumped-on-a-particle';
import { getL2P37Script } from './l2p37-how-big-a-lake-you-need';
import { getL2C37Script } from './l2c37-what-a-battery-label-means';
import { getL2B37Script } from './l2b37-the-bodys-two-fuel-stores';
import { getL3P37Script } from './l3p37-the-pipe-between-two-lakes';
import { getL3C37Script } from './l3c37-the-lithium-in-a-phone-battery';
import { getL3B37Script } from './l3b37-the-path-from-fat-to-muscle';
import { getL2P38Script } from './l2p38-how-hard-to-correct';
import { getL2C38Script } from './l2c38-why-a-camera-sees-a-remote';
import { getL2B38Script } from './l2b38-a-bats-call-and-its-echo';
import { getL3P38Script } from './l3p38-when-the-correction-arrives-late';
import { getL3C38Script } from './l3c38-the-price-of-a-steady-reading';
import { getL3B38Script } from './l3b38-the-muscle-that-deafens-a-bat';
import { getL2P36Script } from './l2p36-how-much-filter-a-town-needs';
import { getL2C36Script } from './l2c36-the-chlorine-the-water-eats';
import { getL2B36Script } from './l2b36-what-a-clean-test-proves';
import { getL3P16Script } from './l3p16-making-a-field';
import { getL3C16Script } from './l3c16-why-magnets-stay';
import { getL3B16Script } from './l3b16-the-compass-that-cannot-say-north';

type ScriptFactory = () => Record<string, DialogNode>;

interface GlossaryEntry {
    term: string;
    definition: string;
}

interface LessonEnrichmentProfile {
    predictionQuestion: string;
    predictionGood: string;
    predictionBadA: string;
    predictionBadB: string;
    mechanismPrompt: string;
    mechanismGood: string;
    mechanismBadA: string;
    mechanismBadB: string;
    extensionPrompt: string;
    extensionGoodA: string;
    extensionGoodB: string;
    extensionBad: string;
}

const BIG_IDEA_GLOSSARY: Record<number, GlossaryEntry[]> = {
    16: [
        { term: 'magnetic field', definition: 'an invisible region where magnetic forces act on moving charges or magnetic materials' },
        { term: 'domain alignment', definition: 'when many tiny magnetic regions in a material point in similar directions' },
        { term: 'magnetoreception', definition: 'the ability of organisms to detect magnetic field information for orientation' },
    ],
    17: [
        { term: 'load path', definition: 'the route forces take through a structure toward supports and foundations' },
        { term: 'compression', definition: 'a squeezing stress that shortens or densifies a material' },
        { term: 'torsion', definition: 'twisting stress produced by torque around a structural axis' },
    ],
    18: [
        { term: 'erosion', definition: 'the removal and transport of soil or rock by water, wind, or ice' },
        { term: 'sediment transport', definition: 'movement of particles by flowing water from one location to another' },
        { term: 'deposition', definition: 'settling of transported particles when flow energy decreases' },
    ],
    19: [
        { term: 'soil profile', definition: 'vertical layers of soil with different texture, chemistry, and biological activity' },
        { term: 'nutrient cycling', definition: 'continuous transformation and reuse of essential elements in ecosystems' },
        { term: 'microbiome', definition: 'the community of microorganisms living in a specific habitat like soil or gut' },
    ],
    20: [
        { term: 'refractive index', definition: 'a ratio describing how much light slows and bends in a material compared with vacuum' },
        { term: 'dispersion', definition: 'the separation of light by wavelength because each color bends by a different amount' },
        { term: 'accommodation', definition: 'biological adjustment of lens shape to focus objects at different distances' },
    ],
    21: [
        { term: 'reservoir', definition: 'a storage location in a cycle where matter can accumulate temporarily' },
        { term: 'flux', definition: 'the rate of transfer of matter or energy between parts of a system' },
        { term: 'feedback loop', definition: 'a cycle where outputs influence future behavior of the same system' },
    ],
    22: [
        { term: 'wavelength', definition: 'distance between repeating points of a wave such as peak to peak' },
        { term: 'resolution', definition: 'ability of a sensing method to distinguish fine detail between nearby features' },
        { term: 'attenuation', definition: 'gradual loss of wave intensity as energy is absorbed or scattered' },
    ],
    23: [
        { term: 'fatigue', definition: 'progressive weakening from repeated loading even below single-cycle failure limits' },
        { term: 'oxidation', definition: 'electron-loss reactions often involved in corrosion and material degradation' },
        { term: 'regeneration', definition: 'biological rebuilding of damaged tissue through coordinated repair phases' },
    ],
    24: [
        { term: 'throughput', definition: 'amount of material or energy passing through a network per unit time' },
        { term: 'bottleneck', definition: 'a limiting step or narrow pathway that constrains overall network performance' },
        { term: 'distribution network', definition: 'connected pathways that route resources from sources to destinations' },
    ],
    25: [
        { term: 'nonlinearity', definition: 'a relationship where output does not scale proportionally with input change' },
        { term: 'sensitivity', definition: 'strong dependence of long-term outcomes on tiny initial differences' },
        { term: 'cascade', definition: 'a chain of linked effects where one change triggers many downstream changes' },
    ],
    26: [
        { term: 'weather patterns', definition: 'the physics of storms, wind, and rain' },
        { term: 'atmospheric chemistry', definition: 'molecules and reactions in the air' },
        { term: 'weather & life', definition: 'how organisms adapt to weather extremes' },
    ],
};

const BI16_TO_25_IDS = new Set([
    'p16', 'c16', 'b16', 'p17', 'c17', 'b17', 'p18', 'c18', 'b18',
    'p19', 'c19', 'b19', 'p20', 'c20', 'b20', 'p21', 'c21', 'b21',
    'p22', 'c22', 'b22', 'p23', 'c23', 'b23', 'p24', 'c24', 'b24',
    'p25', 'c25', 'b25', 'p26', 'c26', 'b26',
    'p27', 'c27', 'b27',
    'p28', 'c28', 'b28',
    'p29', 'c29', 'b29',
    'p30', 'c30', 'b30',
]);

const LESSON_ENRICHMENT_PROFILES: Record<string, LessonEnrichmentProfile> = {
    p16: {
        predictionQuestion: 'Compass challenge: if local field strength increases, what changes first in your navigation signal?',
        predictionGood: 'Needle alignment speed increases toward field direction.',
        predictionBadA: 'Direction becomes random despite stronger field.',
        predictionBadB: 'Magnetic strength has no measurable effect on heading.',
        mechanismPrompt: 'Explain the mechanism by linking field direction, torque, and final orientation.',
        mechanismGood: 'Field exerts torque until the compass reaches stable alignment.',
        mechanismBadA: 'Needles point north only because of arrow shape.',
        mechanismBadB: 'Alignment occurs without force or interaction.',
        extensionPrompt: 'Extension: compare weak and strong-field zones and predict navigation reliability.',
        extensionGoodA: 'Strong fields improve heading confidence but may amplify local distortion near metal.',
        extensionGoodB: 'Weak fields increase uncertainty and slower correction after disturbances.',
        extensionBad: 'Field strength changes but reliability cannot change.',
    },
    c16: {
        predictionQuestion: 'Material test: if domain alignment increases, what optical or magnetic property shifts first?',
        predictionGood: 'Net magnetization increases because more domains point similarly.',
        predictionBadA: 'All materials become equally magnetic regardless of structure.',
        predictionBadB: 'Domain behavior is unrelated to magnetization.',
        mechanismPrompt: 'Explain how micro-scale domains produce macro-scale magnetic response.',
        mechanismGood: 'Aligned domains add vectors to produce stronger net field response.',
        mechanismBadA: 'Magnetism appears without internal structure.',
        mechanismBadB: 'Domains cancel less when heating increases randomness.',
        extensionPrompt: 'Extension: predict what happens after heating then cooling a magnetic sample.',
        extensionGoodA: 'Heating weakens alignment; controlled cooling can partially restore ordering.',
        extensionGoodB: 'Repeated cycles can change hysteresis and response speed.',
        extensionBad: 'Thermal changes never affect magnetic materials.',
    },
    b16: {
        predictionQuestion: 'Migration cue challenge: if magnetic cue quality drops, which behavior shifts first?',
        predictionGood: 'Path correction frequency rises as orientation confidence drops.',
        predictionBadA: 'Animals keep perfect paths with no cue integration.',
        predictionBadB: 'Magnetic sensing cannot influence route choices.',
        mechanismPrompt: 'Explain how magnetoreception interacts with visual or solar cues.',
        mechanismGood: 'Brains fuse multiple cues and reweight them when one cue becomes noisy.',
        mechanismBadA: 'Navigation uses only one cue at all times.',
        mechanismBadB: 'Cue conflict improves precision automatically.',
        extensionPrompt: 'Extension: predict outcomes when cloud cover removes visual landmarks.',
        extensionGoodA: 'Reliance on magnetic cues rises, but uncertainty increases in disturbed fields.',
        extensionGoodB: 'Behavior may shift to periodic recalibration and conservative routing.',
        extensionBad: 'Removing landmarks has zero navigation effect.',
    },
    p17: {
        predictionQuestion: 'Load test: if point load increases on a beam, what shifts first?',
        predictionGood: 'Deflection increases fastest near unsupported spans.',
        predictionBadA: 'Stress stays uniform regardless of support geometry.',
        predictionBadB: 'More load cannot change structural response.',
        mechanismPrompt: 'Explain the load path from applied force to supports.',
        mechanismGood: 'Forces redistribute through members into supports along specific load paths.',
        mechanismBadA: 'Loads disappear before reaching supports.',
        mechanismBadB: 'Geometry does not affect stress concentration.',
        extensionPrompt: 'Extension: compare truss-style and flat-span layouts under the same load.',
        extensionGoodA: 'Truss geometry can reduce peak stress by distributing force paths.',
        extensionGoodB: 'Flat spans may need stronger materials to offset higher bending moments.',
        extensionBad: 'All geometries perform identically under load.',
    },
    c17: {
        predictionQuestion: 'Material choice challenge: if water content rises in concrete, what changes first?',
        predictionGood: 'Porosity tends to increase, lowering final mechanical strength.',
        predictionBadA: 'Extra water always makes stronger concrete.',
        predictionBadB: 'Chemistry is unrelated to structural durability.',
        mechanismPrompt: 'Explain how composition controls microstructure and strength.',
        mechanismGood: 'Chemical ratios shape hydration products that determine pore network and strength.',
        mechanismBadA: 'Strength is set only by external shape.',
        mechanismBadB: 'Molecular structure cannot affect cracks.',
        extensionPrompt: 'Extension: compare steel, concrete, and composite tradeoffs in one design.',
        extensionGoodA: 'Composites can combine stiffness and toughness while managing corrosion risk.',
        extensionGoodB: 'Material pairing should match load type and environment exposure.',
        extensionBad: 'Material chemistry never changes engineering outcomes.',
    },
    b17: {
        predictionQuestion: 'Bone loading challenge: if impact rate increases, what risk rises first?',
        predictionGood: 'Microdamage accumulation rises before visible fracture.',
        predictionBadA: 'Higher impact always improves bone integrity.',
        predictionBadB: 'Living tissue ignores repeated stress.',
        mechanismPrompt: 'Explain how bone structure balances strength, mass, and remodeling.',
        mechanismGood: 'Trabecular and cortical architecture adapt to repeated loads through remodeling.',
        mechanismBadA: 'Bone geometry is static and never adapts.',
        mechanismBadB: 'Only minerals matter; cells do not influence strength.',
        extensionPrompt: 'Extension: predict effects of rest intervals during training cycles.',
        extensionGoodA: 'Recovery time supports repair and reduces fatigue-style failure risk.',
        extensionGoodB: 'Overtraining can outpace remodeling and increase fracture probability.',
        extensionBad: 'Recovery has no role in structural biology.',
    },
    p18: {
        predictionQuestion: 'River dynamics: if flow velocity increases, where does change appear first?',
        predictionGood: 'Shear stress and erosion rise first in high-gradient sections.',
        predictionBadA: 'Fast flow causes immediate deposition everywhere.',
        predictionBadB: 'Velocity cannot influence erosion.',
        mechanismPrompt: 'Explain how energy and slope control erosion versus deposition.',
        mechanismGood: 'Higher kinetic energy mobilizes particles; lower energy zones deposit sediment.',
        mechanismBadA: 'Slope has no effect on transport capacity.',
        mechanismBadB: 'Particles move without flow energy.',
        extensionPrompt: 'Extension: predict outcomes after adding a meander to a straight channel.',
        extensionGoodA: 'Outer bends erode while inner bends accumulate deposited material.',
        extensionGoodB: 'Habitat heterogeneity can increase as flow zones diversify.',
        extensionBad: 'Channel shape cannot affect transport patterns.',
    },
    c18: {
        predictionQuestion: 'Dissolved chemistry test: if acidity increases, what shifts first?',
        predictionGood: 'Mineral dissolution rates increase for susceptible compounds.',
        predictionBadA: 'pH changes never affect dissolved ion levels.',
        predictionBadB: 'All minerals dissolve at identical rates.',
        mechanismPrompt: 'Explain how pH and ion equilibrium influence dissolution.',
        mechanismGood: 'Chemical equilibrium shifts with pH, changing dissolution and precipitation balance.',
        mechanismBadA: 'Ion concentration is fixed regardless of reactions.',
        mechanismBadB: 'Water chemistry cannot alter rock weathering.',
        extensionPrompt: 'Extension: compare upstream fresh input with downstream concentration buildup.',
        extensionGoodA: 'Dilution upstream and accumulation downstream can produce different ion signatures.',
        extensionGoodB: 'Buffer chemistry can moderate rapid pH swings.',
        extensionBad: 'Spatial location never affects dissolved chemistry.',
    },
    b18: {
        predictionQuestion: 'Habitat web challenge: if dissolved oxygen drops, what responds first?',
        predictionGood: 'Sensitive species decline first in stressed zones.',
        predictionBadA: 'All species remain equally unaffected.',
        predictionBadB: 'Oxygen availability does not affect habitat quality.',
        mechanismPrompt: 'Explain how flow zones and chemistry shape ecological niches.',
        mechanismGood: 'Species distributions track oxygen, flow speed, shelter, and food availability.',
        mechanismBadA: 'Habitats are uniform even when conditions vary strongly.',
        mechanismBadB: 'Biology is disconnected from physical river structure.',
        extensionPrompt: 'Extension: predict ecosystem response to seasonal flood pulses.',
        extensionGoodA: 'Flood pulses can reset habitat structure and shift community composition.',
        extensionGoodB: 'Connectivity may rise temporarily, then fragment as waters recede.',
        extensionBad: 'Seasonal flow variation has no ecological impact.',
    },
    p19: {
        predictionQuestion: 'Soil physics test: if compaction increases, what changes first?',
        predictionGood: 'Porosity and infiltration decrease before plant decline appears.',
        predictionBadA: 'Compaction always improves root aeration.',
        predictionBadB: 'Water movement is unrelated to pore structure.',
        mechanismPrompt: 'Explain how pore geometry controls water and gas transport.',
        mechanismGood: 'Pore size distribution sets infiltration, drainage, and oxygen diffusion rates.',
        mechanismBadA: 'All soils transmit water equally regardless of structure.',
        mechanismBadB: 'Soil air exchange is independent of compaction.',
        extensionPrompt: 'Extension: compare coarse and fine textures under the same rainfall pulse.',
        extensionGoodA: 'Coarse soils drain faster; fine soils retain water longer but may limit aeration.',
        extensionGoodB: 'Optimal performance often requires balancing retention with oxygen access.',
        extensionBad: 'Texture has no role in hydrology.',
    },
    c19: {
        predictionQuestion: 'Soil chemistry challenge: if pH shifts acidic, what responds first?',
        predictionGood: 'Nutrient availability and ion form change quickly.',
        predictionBadA: 'Nutrients remain equally available at all pH values.',
        predictionBadB: 'pH does not influence root uptake chemistry.',
        mechanismPrompt: 'Explain the mechanism connecting pH, solubility, and nutrient uptake.',
        mechanismGood: 'pH alters solubility and charge interactions, changing which ions roots can access.',
        mechanismBadA: 'Plant uptake ignores chemical form.',
        mechanismBadB: 'Soil reactions stop once nutrients are added.',
        extensionPrompt: 'Extension: predict benefits and risks of rapid pH correction.',
        extensionGoodA: 'Correction can restore availability but overshoot may trigger new imbalances.',
        extensionGoodB: 'Gradual adjustment supports more stable nutrient dynamics.',
        extensionBad: 'pH correction cannot create tradeoffs.',
    },
    b19: {
        predictionQuestion: 'Soil food web challenge: if organic input rises, what shifts first?',
        predictionGood: 'Microbial activity and decomposition rates increase.',
        predictionBadA: 'Decomposer communities never respond to new carbon input.',
        predictionBadB: 'Biodiversity is unrelated to resource flow.',
        mechanismPrompt: 'Explain how decomposers drive nutrient cycling in soil ecosystems.',
        mechanismGood: 'Microbes and detritivores release nutrients that support plants and higher trophic levels.',
        mechanismBadA: 'Nutrients appear without biological processing.',
        mechanismBadB: 'Food web links do not affect system resilience.',
        extensionPrompt: 'Extension: predict outcomes of pesticide stress on decomposer networks.',
        extensionGoodA: 'Reduced decomposer diversity can slow cycling and weaken ecosystem recovery.',
        extensionGoodB: 'Functional redundancy may buffer losses up to a threshold.',
        extensionBad: 'Removing decomposers has no nutrient effect.',
    },
    p20: {
        predictionQuestion: 'Optics challenge: if focal length decreases, what image behavior shifts first?',
        predictionGood: 'Convergence strength rises, changing image distance and magnification.',
        predictionBadA: 'Focal length does not influence image formation.',
        predictionBadB: 'Rays stop bending when lens curvature increases.',
        mechanismPrompt: 'Explain how refraction geometry sets focus location and image scale.',
        mechanismGood: 'Ray bending at lens surfaces determines where rays intersect and how large images appear.',
        mechanismBadA: 'Magnification occurs without geometric constraints.',
        mechanismBadB: 'Object distance never affects focus.',
        extensionPrompt: 'Extension: predict tradeoffs when maximizing magnification for near objects.',
        extensionGoodA: 'Higher magnification often narrows depth of field and increases sensitivity to placement.',
        extensionGoodB: 'Image brightness and edge clarity may vary with lens setup.',
        extensionBad: 'Magnification can increase forever with no optical cost.',
    },
    c20: {
        predictionQuestion: 'Materials optics challenge: if refractive index rises, what changes first?',
        predictionGood: 'Refraction angle shifts and ray path bends more strongly.',
        predictionBadA: 'Index changes cannot alter light direction.',
        predictionBadB: 'All wavelengths bend by exactly the same amount.',
        mechanismPrompt: 'Explain how refractive index and dispersion influence image quality.',
        mechanismGood: 'Index controls overall bending while dispersion separates wavelengths and can create color fringing.',
        mechanismBadA: 'Dispersion is unrelated to wavelength behavior.',
        mechanismBadB: 'Material chemistry has no optical consequence.',
        extensionPrompt: 'Extension: compare high-index material gains against chromatic tradeoffs.',
        extensionGoodA: 'Higher index may improve compact focusing but can increase dispersion artifacts.',
        extensionGoodB: 'Coatings and design choices can reduce unwanted color separation.',
        extensionBad: 'Material selection cannot affect aberrations.',
    },
    b20: {
        predictionQuestion: 'Vision challenge: if ciliary tension mismatches target distance, what appears first?',
        predictionGood: 'Blur increases because focal plane shifts away from retina.',
        predictionBadA: 'Focus remains perfect regardless of lens shape.',
        predictionBadB: 'Accommodation has no role in near-far vision.',
        mechanismPrompt: 'Explain how accommodation keeps images on the retina.',
        mechanismGood: 'Ciliary muscles change lens curvature to move focus onto retinal tissue.',
        mechanismBadA: 'Retina position moves each time we refocus.',
        mechanismBadB: 'Muscle state cannot influence optical power.',
        extensionPrompt: 'Extension: predict tradeoffs in age-related accommodation decline.',
        extensionGoodA: 'Near focus weakens first, often needing external lens correction.',
        extensionGoodB: 'Task-specific strategies can compensate partially but not fully.',
        extensionBad: 'Accommodation decline has no visual impact.',
    },
    p21: {
        predictionQuestion: 'Tide challenge: if lunar-solar alignment strengthens, what shifts first?',
        predictionGood: 'Tidal range increases between high and low water levels.',
        predictionBadA: 'Alignment cannot influence sea-level cycles.',
        predictionBadB: 'Only wind sets repeating tidal timing.',
        mechanismPrompt: 'Explain how orbital forcing and rotation create predictable cycles.',
        mechanismGood: 'Gravitational forcing plus Earth rotation produces repeating tide timing and range.',
        mechanismBadA: 'Tides occur randomly without periodic drivers.',
        mechanismBadB: 'Celestial geometry has no ocean effect.',
        extensionPrompt: 'Extension: predict coastal planning implications of spring versus neap tides.',
        extensionGoodA: 'Infrastructure timing and navigation windows should adapt to cycle amplitude.',
        extensionGoodB: 'Risk management should account for compounded surge during high-range tides.',
        extensionBad: 'Tidal range has no operational relevance.',
    },
    c21: {
        predictionQuestion: 'Carbon cycle challenge: if combustion outpaces photosynthesis, what shifts first?',
        predictionGood: 'Atmospheric carbon load trends upward.',
        predictionBadA: 'Cycle reservoirs prevent any concentration change.',
        predictionBadB: 'Flux imbalance cannot affect long-term storage.',
        mechanismPrompt: 'Explain how reservoir flux imbalance changes system state over time.',
        mechanismGood: 'When source flux exceeds sink flux, reservoirs accumulate carbon in specific compartments.',
        mechanismBadA: 'Flux rates do not influence reservoir size.',
        mechanismBadB: 'Carbon remains fixed in one form permanently.',
        extensionPrompt: 'Extension: predict how restoring sink processes affects stabilization.',
        extensionGoodA: 'Strengthening sinks can reduce net accumulation if maintained over time.',
        extensionGoodB: 'Timing matters because delayed action allows larger interim buildup.',
        extensionBad: 'Sink changes cannot influence cycle balance.',
    },
    b21: {
        predictionQuestion: 'Respiration challenge: if oxygen drops while demand rises, what changes first?',
        predictionGood: 'ATP efficiency declines and stress signals increase.',
        predictionBadA: 'Lower oxygen improves ATP efficiency.',
        predictionBadB: 'Metabolic cycles are unaffected by inputs.',
        mechanismPrompt: 'Explain how oxygen availability constrains aerobic ATP pathways.',
        mechanismGood: 'Oxygen-limited electron transport reduces efficient ATP production capacity.',
        mechanismBadA: 'ATP output is constant regardless of oxygen supply.',
        mechanismBadB: 'Feedback regulation does not exist in metabolism.',
        extensionPrompt: 'Extension: predict adaptation options under sustained hypoxia.',
        extensionGoodA: 'Organisms can adjust demand, delivery, and pathway usage but with tradeoffs.',
        extensionGoodB: 'Compensation may preserve survival while reducing peak performance.',
        extensionBad: 'Hypoxia requires no physiological adjustment.',
    },
    p22: {
        predictionQuestion: 'Seismic mapping challenge: if wave velocity changes between layers, what appears first?',
        predictionGood: 'Travel-time differences reveal hidden boundary structure.',
        predictionBadA: 'Layer properties cannot affect arrival timing.',
        predictionBadB: 'All waves move identically through all materials.',
        mechanismPrompt: 'Explain how wave speed contrasts encode subsurface geometry.',
        mechanismGood: 'Refraction and reflection at boundaries alter paths and arrival sequences.',
        mechanismBadA: 'Wave paths ignore material transitions.',
        mechanismBadB: 'Timing data cannot infer internal structure.',
        extensionPrompt: 'Extension: predict benefits of adding more sensor stations.',
        extensionGoodA: 'Denser sampling improves triangulation and uncertainty reduction.',
        extensionGoodB: 'Multiple paths can separate true signals from local noise.',
        extensionBad: 'Sensor count has no effect on mapping quality.',
    },
    c22: {
        predictionQuestion: 'Spectroscopy challenge: if a sample includes a new element, what shifts first?',
        predictionGood: 'New absorption or emission lines appear at characteristic wavelengths.',
        predictionBadA: 'Element identity cannot affect spectral signatures.',
        predictionBadB: 'All elements produce identical spectra.',
        mechanismPrompt: 'Explain how electron transitions create spectral fingerprints.',
        mechanismGood: 'Discrete energy levels produce specific wavelength transitions unique to each element.',
        mechanismBadA: 'Spectral lines are random and non-diagnostic.',
        mechanismBadB: 'Wavelength has no relation to energy change.',
        extensionPrompt: 'Extension: predict tradeoffs between high resolution and signal intensity.',
        extensionGoodA: 'Higher resolution separates close lines but may reduce signal strength per channel.',
        extensionGoodB: 'Optimizing integration time can recover usable signal with finer detail.',
        extensionBad: 'Resolution never affects measurement quality.',
    },
    b22: {
        predictionQuestion: 'Ultrasound challenge: if frequency increases, what tends to change first?',
        predictionGood: 'Resolution improves while penetration depth usually decreases.',
        predictionBadA: 'Higher frequency improves both depth and resolution without tradeoff.',
        predictionBadB: 'Frequency does not affect imaging behavior.',
        mechanismPrompt: 'Explain how wavelength and attenuation shape imaging limits.',
        mechanismGood: 'Shorter wavelengths resolve finer detail but attenuate more strongly in tissue.',
        mechanismBadA: 'Attenuation is independent of wave frequency.',
        mechanismBadB: 'Echo timing cannot reconstruct depth.',
        extensionPrompt: 'Extension: choose settings for deep-organ versus shallow-vascular imaging.',
        extensionGoodA: 'Use lower frequency for depth and higher frequency for superficial detail.',
        extensionGoodB: 'Protocol choice should match tissue depth and clinical target.',
        extensionBad: 'One frequency is always optimal for every target.',
    },
    p23: {
        predictionQuestion: 'Fracture challenge: if cyclic load increases, what changes first?',
        predictionGood: 'Crack growth rate rises after stress concentration zones activate.',
        predictionBadA: 'Repeated loading cannot cause progressive damage.',
        predictionBadB: 'Fatigue occurs only after one extreme overload.',
        mechanismPrompt: 'Explain how stress concentration drives crack initiation and propagation.',
        mechanismGood: 'Local stress peaks near defects accelerate crack nucleation and growth cycles.',
        mechanismBadA: 'Defects do not influence fracture risk.',
        mechanismBadB: 'Cracks spread uniformly with no hotspots.',
        extensionPrompt: 'Extension: predict benefit of reducing peak loads versus reducing cycle count.',
        extensionGoodA: 'Lower peak stress can greatly extend fatigue life in sensitive regions.',
        extensionGoodB: 'Cycle management also helps when peak reduction is limited.',
        extensionBad: 'Fatigue life is fixed and cannot be improved.',
    },
    c23: {
        predictionQuestion: 'Corrosion challenge: if moisture and oxygen increase, what shifts first?',
        predictionGood: 'Electrochemical oxidation rates rise at vulnerable surfaces.',
        predictionBadA: 'Corrosion rate is unrelated to environment chemistry.',
        predictionBadB: 'Metals cannot undergo oxidation in real conditions.',
        mechanismPrompt: 'Explain the redox pathway that converts metal atoms into corrosion products.',
        mechanismGood: 'Anodic oxidation and cathodic reduction couple through electron and ion transport.',
        mechanismBadA: 'Rust forms without electron transfer.',
        mechanismBadB: 'Protective coatings never alter electrochemical pathways.',
        extensionPrompt: 'Extension: compare barrier coatings with sacrificial protection strategies.',
        extensionGoodA: 'Barrier layers block reactants while sacrificial anodes redirect oxidation.',
        extensionGoodB: 'Best protection often combines material choice, coating, and environment control.',
        extensionBad: 'All anti-corrosion strategies perform identically.',
    },
    b23: {
        predictionQuestion: 'Healing challenge: if inflammation is prolonged, what changes first?',
        predictionGood: 'Repair progression slows and scar risk may increase.',
        predictionBadA: 'Long inflammation always accelerates regeneration.',
        predictionBadB: 'Healing phases are independent and unordered.',
        mechanismPrompt: 'Explain how inflammation, proliferation, and remodeling phases coordinate repair.',
        mechanismGood: 'Phase timing controls cell recruitment, matrix formation, and tissue strengthening.',
        mechanismBadA: 'Tissues regenerate fully without signaling control.',
        mechanismBadB: 'Blood supply does not influence healing quality.',
        extensionPrompt: 'Extension: predict effects of reduced perfusion on wound closure.',
        extensionGoodA: 'Lower nutrient and oxygen delivery can delay closure and weaken regeneration.',
        extensionGoodB: 'Targeted support can improve outcomes by restoring local conditions.',
        extensionBad: 'Perfusion has no role in tissue repair.',
    },
    p24: {
        predictionQuestion: 'Flow network challenge: if one branch narrows, what shifts first?',
        predictionGood: 'Local resistance increases and upstream pressure rises.',
        predictionBadA: 'Bottlenecks do not affect total throughput.',
        predictionBadB: 'Flow rerouting cannot occur in connected networks.',
        mechanismPrompt: 'Explain how pressure gradients and resistance determine branch flow.',
        mechanismGood: 'Flow redistributes to lower-resistance paths when one segment constricts.',
        mechanismBadA: 'Pressure does not drive movement in networks.',
        mechanismBadB: 'Branch geometry cannot affect throughput.',
        extensionPrompt: 'Extension: compare adding a parallel branch versus widening the bottleneck.',
        extensionGoodA: 'Parallel routing and widening can both relieve pressure but with different efficiency gains.',
        extensionGoodB: 'Design choice depends on cost, constraints, and control needs.',
        extensionBad: 'Network redesign cannot improve delivery.',
    },
    c24: {
        predictionQuestion: 'Reaction network challenge: if one catalytic step slows, what changes first?',
        predictionGood: 'Intermediates accumulate upstream of the bottleneck step.',
        predictionBadA: 'Rate-limiting steps do not alter concentration patterns.',
        predictionBadB: 'Catalysts cannot influence network throughput.',
        mechanismPrompt: 'Explain how bottlenecks control pathway flux distribution.',
        mechanismGood: 'Slow steps constrain total flux and reshape intermediate pools across branches.',
        mechanismBadA: 'Every step contributes equally regardless of kinetics.',
        mechanismBadB: 'Pathway topology has no effect on outputs.',
        extensionPrompt: 'Extension: predict outcomes of rerouting flux through an alternate pathway.',
        extensionGoodA: 'Alternate routes can restore throughput but may change byproducts.',
        extensionGoodB: 'Catalyst tuning can rebalance selectivity and productivity.',
        extensionBad: 'Rerouting cannot affect reaction outcomes.',
    },
    b24: {
        predictionQuestion: 'Vascular transport challenge: if one vessel pathway is constricted, what changes first?',
        predictionGood: 'Local delivery drops and compensatory redistribution begins.',
        predictionBadA: 'Constricted pathways do not affect tissue supply.',
        predictionBadB: 'Networked vessels cannot reroute flow.',
        mechanismPrompt: 'Explain how branching and resistance shape biological delivery.',
        mechanismGood: 'Pressure gradients and branch resistance govern where nutrients and signals can reach.',
        mechanismBadA: 'Transport rate is independent of vessel architecture.',
        mechanismBadB: 'Tissues receive equal supply regardless of pathway status.',
        extensionPrompt: 'Extension: compare short-term compensation with long-term vascular adaptation.',
        extensionGoodA: 'Immediate rerouting can stabilize function while remodeling supports long-term recovery.',
        extensionGoodB: 'Adaptation success depends on demand level and collateral capacity.',
        extensionBad: 'Biological transport networks do not adapt.',
    },
    p25: {
        predictionQuestion: 'Chaos challenge: if initial angle shifts slightly, what appears first over time?',
        predictionGood: 'Trajectories diverge progressively despite nearly identical starts.',
        predictionBadA: 'Small initial changes cannot alter long-term motion.',
        predictionBadB: 'Chaotic systems become more predictable with time automatically.',
        mechanismPrompt: 'Explain sensitivity to initial conditions in nonlinear dynamics.',
        mechanismGood: 'Nonlinear coupling amplifies tiny differences into large trajectory separation.',
        mechanismBadA: 'System equations force identical outcomes from nearby starts.',
        mechanismBadB: 'Feedback is irrelevant to chaotic motion.',
        extensionPrompt: 'Extension: predict what control strategies can still work in chaotic regimes.',
        extensionGoodA: 'Short-horizon forecasting plus continual correction can stabilize useful behavior.',
        extensionGoodB: 'Controlling boundary conditions can reduce divergence growth rate.',
        extensionBad: 'Chaos means control and prediction are both impossible.',
    },
    c25: {
        predictionQuestion: 'Chain reaction challenge: if trigger frequency rises, what changes first?',
        predictionGood: 'Propagation speed and amplification risk increase.',
        predictionBadA: 'Trigger rate cannot affect chain progression.',
        predictionBadB: 'Inhibitors never change runaway behavior.',
        mechanismPrompt: 'Explain how initiation, propagation, and termination govern reaction cascades.',
        mechanismGood: 'Balance between propagation and termination determines whether cascades grow or stop.',
        mechanismBadA: 'Chain reactions proceed identically regardless of inhibitors.',
        mechanismBadB: 'Propagation occurs without reactive intermediates.',
        extensionPrompt: 'Extension: compare reducing initiators versus increasing quenchers.',
        extensionGoodA: 'Both can suppress cascades, but kinetics and side effects differ.',
        extensionGoodB: 'Layered control is often most reliable for runaway prevention.',
        extensionBad: 'Cascade control has no practical strategy.',
    },
    b25: {
        predictionQuestion: 'Mutation cascade challenge: if one variant gains advantage, what shifts first?',
        predictionGood: 'Frequency of linked traits can rise through population feedback.',
        predictionBadA: 'Single variants cannot influence population dynamics.',
        predictionBadB: 'Selection pressure has no effect on trait prevalence.',
        mechanismPrompt: 'Explain how mutation, selection, and inheritance create cascading population change.',
        mechanismGood: 'Small trait differences can amplify across generations under persistent selection pressure.',
        mechanismBadA: 'Evolutionary change occurs without differential survival.',
        mechanismBadB: 'Population structure cannot affect mutation spread.',
        extensionPrompt: 'Extension: predict tradeoffs of rapid adaptation under changing environments.',
        extensionGoodA: 'Fast adaptation can improve short-term fitness but reduce diversity buffers.',
        extensionGoodB: 'Variable environments may favor flexible trait distributions over single extremes.',
        extensionBad: 'Adaptation speed never creates tradeoffs.'
    }
};

const parseBigIdeaFromLessonId = (lessonId: string): number => {
    const match = lessonId.match(/\d+/);
    return match ? Number(match[0]) : 0;
};

const getGlossaryForLesson = (lessonId: string): GlossaryEntry[] => {
    const bigIdea = parseBigIdeaFromLessonId(lessonId);
    return BIG_IDEA_GLOSSARY[bigIdea] ?? [];
};

const getDisciplineFromLessonId = (lessonId: string): 'physics' | 'chemistry' | 'biology' => {
    if (lessonId.startsWith('c')) return 'chemistry';
    if (lessonId.startsWith('b')) return 'biology';
    return 'physics';
};

const getDisciplineCoaching = (lessonId: string) => {
    const discipline = getDisciplineFromLessonId(lessonId);
    if (discipline === 'chemistry') {
        return {
            vocabRetry: 'Definitions help you track species, reactions, and concentration changes with precision.',
            predictionRetryA: 'Track which chemical variable shifts first after the condition change, then follow downstream reactions.',
            predictionRetryB: 'Chemical systems are responsive: at least one concentration, rate, or pathway signal should move first.',
            mechanismRetryA: 'Build a reaction pathway: changed condition, first chemical response, then observed system effect.',
            mechanismRetryB: 'Use one glossary term and tie it to a measurable chemistry signal such as rate, flux, or composition.',
            extensionRetry: 'Chemical tradeoffs are common: improving one metric can shift yield, selectivity, stability, or byproducts.',
        };
    }
    if (discipline === 'biology') {
        return {
            vocabRetry: 'Definitions help you connect structure, function, and adaptation using evidence from living systems.',
            predictionRetryA: 'Find the first biological response after the condition shift, then track organism or tissue-level consequences.',
            predictionRetryB: 'Living systems use feedback; a key marker usually shifts first before broader phenotype changes appear.',
            mechanismRetryA: 'Explain the biological pathway: trigger, regulatory response, and resulting functional outcome.',
            mechanismRetryB: 'Use one glossary term and connect it to a measured biological indicator such as survival, growth, or efficiency.',
            extensionRetry: 'Biological tradeoffs are expected: gains in one trait can create costs in resilience, energy, or long-term stability.',
        };
    }
    return {
        vocabRetry: 'Definitions help you describe forces, signals, and constraints with precise physical reasoning.',
        predictionRetryA: 'Track the first measurable physical variable that moves after the control change, then follow the chain.',
        predictionRetryB: 'Physical systems respond through causal sequences, so at least one observable should shift first.',
        mechanismRetryA: 'State the physical mechanism in order: input change, governing interaction, and measured output.',
        mechanismRetryB: 'Use one glossary term and tie it to observable evidence from the visual model.',
        extensionRetry: 'Physical designs involve tradeoffs: increasing one performance metric often reduces stability, efficiency, or precision.',
    };
};

const getEnrichmentProfile = (lessonId: string): LessonEnrichmentProfile => {
    return LESSON_ENRICHMENT_PROFILES[lessonId] ?? {
        predictionQuestion: 'Prediction round: if you increase a key driver in this system, what is the most likely first effect?',
        predictionGood: 'One measurable output shifts before others.',
        predictionBadA: 'Everything changes equally at once.',
        predictionBadB: 'No output changes in a responsive system.',
        mechanismPrompt: 'Explain the mechanism by linking a specific cause to a measurable effect.',
        mechanismGood: 'The model links a specific cause to a measured effect.',
        mechanismBadA: 'The result happened randomly without mechanism.',
        mechanismBadB: 'Observed changes need no explanatory model.',
        extensionPrompt: 'Extension challenge: choose one control to push to an extreme and predict a tradeoff before testing.',
        extensionGoodA: 'I predict higher output but lower stability.',
        extensionGoodB: 'I predict improved speed with reduced precision.',
        extensionBad: 'I predict no tradeoff in a constrained system.',
    };
};

const appendOption = (node: DialogNode, option: { id: string; label: string; nextNodeId: string; sentiment?: 'positive' | 'neutral' | 'negative' }) => {
    const options = node.options ?? [];
    if (!options.some(o => o.id === option.id)) {
        node.options = [...options, option];
    }
};

const enrichScriptForAdvancedBigIdeas = (lessonId: string, baseFactory: ScriptFactory): ScriptFactory => {
    return () => {
        const script = baseFactory();
        if (!BI16_TO_25_IDS.has(lessonId) || !script.root) {
            return script;
        }

        const glossary = getGlossaryForLesson(lessonId);
        const profile = getEnrichmentProfile(lessonId);
        const coaching = getDisciplineCoaching(lessonId);
        const defaultNext = script.root.options?.find(o => o.sentiment === 'positive')?.nextNodeId
            ?? script.root.options?.[0]?.nextNodeId
            ?? 'root';

        const checkpointId = script.checkpoint ? 'checkpoint' : undefined;
        const checkpointCorrectId = script.checkpoint_correct ? 'checkpoint_correct' : undefined;
        const discoveryId = script.discovery ? 'discovery' : undefined;

        const vocabDetails = glossary.length
            ? glossary.map(entry => `**${entry.term}** means ${entry.definition}.`).join(' ')
            : '**core concept** means the main rule that explains what changes and why.';

        appendOption(script.root, {
            id: 'vocab_primer',
            label: 'Teach me key words first.',
            nextNodeId: 'enrich_vocab_intro',
            sentiment: 'neutral',
        });
        appendOption(script.root, {
            id: 'prediction_challenge',
            label: 'Give me a prediction challenge.',
            nextNodeId: 'enrich_prediction',
            sentiment: 'neutral',
        });

        script.enrich_vocab_intro = {
            id: 'enrich_vocab_intro',
            speaker: 'AI',
            content: `Great choice. Before we continue, here are your lesson anchors: ${vocabDetails}`,
            options: [
                { id: 'vocab_check', label: 'Quiz me on these terms.', nextNodeId: 'enrich_vocab_check' },
                { id: 'vocab_continue', label: 'Continue to the main lesson.', nextNodeId: defaultNext },
            ],
        };

        script.enrich_vocab_check = {
            id: 'enrich_vocab_check',
            speaker: 'AI',
            content: 'Quick check: when we define a term carefully, what does that help you do during the simulation?',
            options: [
                { id: 'vocab_good', label: 'Connect controls to cause-and-effect patterns.', nextNodeId: 'enrich_vocab_feedback', sentiment: 'positive' },
                { id: 'vocab_bad1', label: 'Memorize words without using evidence.', nextNodeId: 'enrich_vocab_retry' },
                { id: 'vocab_bad2', label: 'Skip reasoning and jump to answers.', nextNodeId: 'enrich_vocab_retry' },
            ],
        };

        script.enrich_vocab_retry = {
            id: 'enrich_vocab_retry',
            speaker: 'AI',
            content: coaching.vocabRetry,
            options: [{ id: 'vocab_retry_next', label: 'Got it. Continue.', nextNodeId: 'enrich_vocab_feedback' }],
        };

        script.enrich_vocab_feedback = {
            id: 'enrich_vocab_feedback',
            speaker: 'AI',
            content: 'Exactly. Now use those definitions while adjusting controls and reading outcomes.',
            options: [{ id: 'vocab_to_main', label: 'Start the main path.', nextNodeId: defaultNext }],
        };

        script.enrich_prediction = {
            id: 'enrich_prediction',
            speaker: 'AI',
            content: profile.predictionQuestion,
            options: [
                { id: 'pred_good', label: profile.predictionGood, nextNodeId: 'enrich_prediction_feedback', sentiment: 'positive' },
                { id: 'pred_bad1', label: profile.predictionBadA, nextNodeId: 'enrich_prediction_retry_a' },
                { id: 'pred_bad2', label: profile.predictionBadB, nextNodeId: 'enrich_prediction_retry_b' },
            ],
        };

        script.enrich_prediction_retry_a = {
            id: 'enrich_prediction_retry_a',
            speaker: 'AI',
            content: `Careful: "${profile.predictionBadA}" skips the first measurable response. ${coaching.predictionRetryA}`,
            options: [{ id: 'pred_retry_a_next', label: 'Retry with a causal sequence.', nextNodeId: 'enrich_prediction_feedback' }],
        };

        script.enrich_prediction_retry_b = {
            id: 'enrich_prediction_retry_b',
            speaker: 'AI',
            content: `Check this assumption: "${profile.predictionBadB}" misses system sensitivity. ${coaching.predictionRetryB}`,
            options: [{ id: 'pred_retry_next', label: 'Continue with that model.', nextNodeId: 'enrich_prediction_feedback' }],
        };

        script.enrich_prediction_feedback = {
            id: 'enrich_prediction_feedback',
            speaker: 'AI',
            content: 'Nice. Use this prediction habit: choose, predict, test, and revise using evidence.',
            options: [{ id: 'pred_to_main', label: 'Continue to lesson flow.', nextNodeId: defaultNext }],
        };

        if (checkpointCorrectId && checkpointId && script[checkpointCorrectId]) {
            const originalCheckpointOptions = script[checkpointCorrectId].options ?? [];
            const originalDiscoveryNext = originalCheckpointOptions[0]?.nextNodeId ?? discoveryId ?? 'complete';
            script[checkpointCorrectId].options = [
                { id: 'explain_first', label: 'Explain why that answer works.', nextNodeId: 'enrich_checkpoint_explain' },
                ...originalCheckpointOptions,
            ];

            script.enrich_checkpoint_explain = {
                id: 'enrich_checkpoint_explain',
                speaker: 'AI',
                content: `Strong answer. ${profile.mechanismPrompt} Use at least one definition: ${vocabDetails}`,
                options: [
                    { id: 'exp_good', label: profile.mechanismGood, nextNodeId: 'enrich_checkpoint_feedback', sentiment: 'positive' },
                    { id: 'exp_bad_a', label: profile.mechanismBadA, nextNodeId: 'enrich_checkpoint_retry_a' },
                    { id: 'exp_bad_b', label: profile.mechanismBadB, nextNodeId: 'enrich_checkpoint_retry_b' },
                ],
            };

            script.enrich_checkpoint_retry_a = {
                id: 'enrich_checkpoint_retry_a',
                speaker: 'AI',
                content: `"${profile.mechanismBadA}" leaves out the causal chain. ${coaching.mechanismRetryA}`,
                options: [{ id: 'exp_retry_a_next', label: 'Rebuild the mechanism step-by-step.', nextNodeId: 'enrich_checkpoint_feedback' }],
            };

            script.enrich_checkpoint_retry_b = {
                id: 'enrich_checkpoint_retry_b',
                speaker: 'AI',
                content: `"${profile.mechanismBadB}" does not match the model structure. ${coaching.mechanismRetryB}`,
                options: [{ id: 'exp_retry_b_next', label: 'Retry with evidence and vocabulary.', nextNodeId: 'enrich_checkpoint_feedback' }],
            };

            script.enrich_checkpoint_feedback = {
                id: 'enrich_checkpoint_feedback',
                speaker: 'AI',
                content: 'Excellent. You are now reasoning like a scientist: definitions plus evidence plus mechanism.',
                options: [{ id: 'exp_to_discovery', label: 'Move to discovery.', nextNodeId: originalDiscoveryNext }],
            };
        }

        if (discoveryId && script[discoveryId]) {
            const originalDiscoveryOptions = script[discoveryId].options ?? [];
            const completeNext = originalDiscoveryOptions[0]?.nextNodeId ?? 'complete';
            script[discoveryId].options = [
                { id: 'discovery_extension', label: 'Give me one extension challenge.', nextNodeId: 'enrich_extension' },
                ...originalDiscoveryOptions,
            ];

            script.enrich_extension = {
                id: 'enrich_extension',
                speaker: 'AI',
                content: profile.extensionPrompt,
                options: [
                    { id: 'ext_choice1', label: profile.extensionGoodA, nextNodeId: 'enrich_extension_feedback', sentiment: 'positive' },
                    { id: 'ext_choice2', label: profile.extensionGoodB, nextNodeId: 'enrich_extension_feedback', sentiment: 'positive' },
                    { id: 'ext_choice3', label: profile.extensionBad, nextNodeId: 'enrich_extension_retry' },
                ],
            };

            script.enrich_extension_retry = {
                id: 'enrich_extension_retry',
                speaker: 'AI',
                content: coaching.extensionRetry,
                options: [{ id: 'ext_retry_next', label: 'Continue.', nextNodeId: 'enrich_extension_feedback' }],
            };

            script.enrich_extension_feedback = {
                id: 'enrich_extension_feedback',
                speaker: 'AI',
                content: 'Great extension reasoning. You are ready to conclude with stronger conceptual depth.',
                options: [{ id: 'ext_to_complete', label: 'Finish lesson.', nextNodeId: completeNext }],
            };
        }

        return script;
    };
};

// --- Script Map: lessonId → script factory ---
const BASE_LESSON_SCRIPTS: Record<string, ScriptFactory> = {
    'p1': getP1Script,
    'c1': getC1Script,
    'b1': getB1Script,
    'p2': getP2Script,
    'c2': getC2Script,
    'b2': getB2Script,
    'p3': getP3Script,
    'c3': getC3Script,
    'b3': getB3Script,
    'p4': getP4Script,
    'c4': getC4Script,
    'b4': getB4Script,
    'p5': getP5Script,
    'c5': getC5Script,
    'b5': getB5Script,
    'p6': getP6Script,
    'c6': getC6Script,
    'b6': getB6Script,
    'p7': getP7Script,
    'c7': getC7Script,
    'b7': getB7Script,
    'p8': getP8Script,
    'c8': getC8Script,
    'b8': getB8Script,
    'p9': getP9Script,
    'c9': getC9Script,
    'b9': getB9Script,
    'p10': getP10Script,
    'c10': getC10Script,
    'b10': getB10Script,
    'p11': getP11Script,
    'c11': getC11Script,
    'b11': getB11Script,
    'p12': getP12Script,
    'c12': getC12Script,
    'b12': getB12Script,
    'p13': getP13Script,
    'c13': getC13Script,
    'b13': getB13Script,
    'p14': getP14Script,
    'c14': getC14Script,
    'b14': getB14Script,
    'p15': getP15Script,
    'c15': getC15Script,
    'b15': getB15Script,
    'p16': getP16Script,
    'c16': getC16Script,
    'b16': getB16Script,
    'p17': getP17Script,
    'c17': getC17Script,
    'b17': getB17Script,
    'p18': getP18Script,
    'c18': getC18Script,
    'b18': getB18Script,
    'p19': getP19Script,
    'c19': getC19Script,
    'b19': getB19Script,
    'p20': getP20Script,
    'c20': getC20Script,
    'b20': getB20Script,
    'p21': getP21Script,
    'c21': getC21Script,
    'b21': getB21Script,
    'p22': getP22Script,
    'c22': getC22Script,
    'b22': getB22Script,
    'p23': getP23Script,
    'c23': getC23Script,
    'b23': getB23Script,
    'p24': getP24Script,
    'c24': getC24Script,
    'b24': getB24Script,
    'p25': getP25Script,
    'c25': getC25Script,
    'b25': getB25Script,
    'p26': getP26Script,
    'c26': getC26Script,
    'b26': getB26Script,
    'p27': getP27Script,
    'c27': getC27Script,
    'b27': getB27Script,
    'p28': getP28Script,
    'c28': getC28Script,
    'b28': getB28Script,
    'p29': getP29Script,
    'c29': getC29Script,
    'b29': getB29Script,
    'p30': getP30Script,
    'c30': getC30Script,
    'b30': getB30Script,
    'p31': getP31Script,
    'c31': getC31Script,
    'b31': getB31Script,
    'p32': getP32Script,
    'c32': getC32Script,
    'b32': getB32Script,
    'p33': getP33Script,
    'c33': getC33Script,
    'b33': getB33Script,
    'p34': getP34Script,
    'c34': getC34Script,
    'b34': getB34Script,
    'p35': getP35Script,
    'c35': getC35Script,
    'b35': getB35Script,
    'p36': getP36Script,
    'c36': getC36Script,
    'b36': getB36Script,
    'p37': getP37Script,
    'c37': getC37Script,
    'b37': getB37Script,
    'p38': getP38Script,
    'c38': getC38Script,
    'b38': getB38Script,
    'p39': getP39Script,
    'c39': getC39Script,
    'b39': getB39Script,
    'p40': getP40Script,
    'c40': getC40Script,
    'b40': getB40Script,
    'p41': getP41Script,
    'c41': getC41Script,
    'b41': getB41Script,
    'p42': getP42Script,
    'c42': getC42Script,
    'b42': getB42Script,
    'p43': getP43Script,
    'c43': getC43Script,
    'b43': getB43Script,
    'p44': getP44Script,
    'c44': getC44Script,
    'b44': getB44Script,
    'p45': getP45Script,
    'c45': getC45Script,
    'b45': getB45Script,
    'p46': getP46Script,
    'c46': getC46Script,
    'b46': getB46Script,
    'p47': getP47Script,
    'c47': getC47Script,
    'b47': getB47Script,
    'p48': getP48Script,
    'c48': getC48Script,
    'b48': getB48Script,
    'p49': getP49Script,
    'c49': getC49Script,
    'b49': getB49Script,
    'p50': getP50Script,
    'c50': getC50Script,
    'b50': getB50Script,

    // --- Level 2 (grades 6-8) ---
    // The id deliberately starts with a digit after the leading letter, so
    // Number.parseInt(id.slice(1)) is 2, not 33. That keeps it outside the
    // `bigIdea >= 21` Level 1 normalisation, which would otherwise flatten its
    // multi-branch maths questions into single-option steps.
    'l2p1': getL2P1Script,
    'l2c1': getL2C1Script,
    'l2b1': getL2B1Script,
    'l2p33': getL2P33Script,
    'l2c33': getL2C33Script,
    'l2b33': getL2B33Script,
    'l2p49': getL2P49Script,
    'l3p1': getL3P1Script,
    'l3c1': getL3C1Script,
    'l3b1': getL3B1Script,
    'l2p2': getL2P2Script,
    'l2c2': getL2C2Script,
    'l2b2': getL2B2Script,
    'l3p2': getL3P2Script,
    'l3c2': getL3C2Script,
    'l3b2': getL3B2Script,
    'l2p3': getL2P3Script,
    'l2c3': getL2C3Script,
    'l2b3': getL2B3Script,
    'l3p3': getL3P3Script,
    'l3c3': getL3C3Script,
    'l3b3': getL3B3Script,
    'l2p4': getL2P4Script,
    'l2c4': getL2C4Script,
    'l2b4': getL2B4Script,
    'l3p4': getL3P4Script,
    'l3c4': getL3C4Script,
    'l3b4': getL3B4Script,
    'l2p5': getL2P5Script,
    'l2c5': getL2C5Script,
    'l2b5': getL2B5Script,
    'l3p5': getL3P5Script,
    'l3c5': getL3C5Script,
    'l3b5': getL3B5Script,
    'l2p6': getL2P6Script,
    'l2c6': getL2C6Script,
    'l2b6': getL2B6Script,
    'l3p6': getL3P6Script,
    'l3c6': getL3C6Script,
    'l3b6': getL3B6Script,
    'l2p7': getL2P7Script,
    'l2c7': getL2C7Script,
    'l2b7': getL2B7Script,
    'l3p7': getL3P7Script,
    'l3c7': getL3C7Script,
    'l3b7': getL3B7Script,
    'l2p8': getL2P8Script,
    'l2c8': getL2C8Script,
    'l2b8': getL2B8Script,
    'l3p8': getL3P8Script,
    'l3c8': getL3C8Script,
    'l3b8': getL3B8Script,
    'l2p9': getL2P9Script,
    'l2c9': getL2C9Script,
    'l2b9': getL2B9Script,
    'l3p9': getL3P9Script,
    'l3c9': getL3C9Script,
    'l3b9': getL3B9Script,
    'l2p10': getL2P10Script,
    'l2c10': getL2C10Script,
    'l2b10': getL2B10Script,
    'l3p10': getL3P10Script,
    'l3c10': getL3C10Script,
    'l3b10': getL3B10Script,
    'l2p11': getL2P11Script,
    'l2c11': getL2C11Script,
    'l2b11': getL2B11Script,
    'l3p11': getL3P11Script,
    'l3c11': getL3C11Script,
    'l3b11': getL3B11Script,
    'l2p12': getL2P12Script,
    'l2c12': getL2C12Script,
    'l2b12': getL2B12Script,
    'l3p12': getL3P12Script,
    'l3c12': getL3C12Script,
    'l3b12': getL3B12Script,
    'l2p13': getL2P13Script,
    'l2c13': getL2C13Script,
    'l2b13': getL2B13Script,
    'l3p13': getL3P13Script,
    'l3c13': getL3C13Script,
    'l3b13': getL3B13Script,
    'l2p14': getL2P14Script,
    'l2c14': getL2C14Script,
    'l2b14': getL2B14Script,
    'l3p14': getL3P14Script,
    'l3c14': getL3C14Script,
    'l3b14': getL3B14Script,
    'l2p15': getL2P15Script,
    'l2c15': getL2C15Script,
    'l2b15': getL2B15Script,
    'l3p15': getL3P15Script,
    'l3c15': getL3C15Script,
    'l3b15': getL3B15Script,
    'l2p16': getL2P16Script,
    'l2c16': getL2C16Script,
    'l2b16': getL2B16Script,
    'l3p16': getL3P16Script,
    'l3c16': getL3C16Script,
    'l3b16': getL3B16Script,
    'l2p17': getL2P17Script,
    'l2c17': getL2C17Script,
    'l2b17': getL2B17Script,
    'l3p17': getL3P17Script,
    'l3c17': getL3C17Script,
    'l3b17': getL3B17Script,
    'l2p18': getL2P18Script,
    'l2c18': getL2C18Script,
    'l2b18': getL2B18Script,
    'l3p18': getL3P18Script,
    'l3c18': getL3C18Script,
    'l3b18': getL3B18Script,
    'l2p19': getL2P19Script,
    'l2c19': getL2C19Script,
    'l2b19': getL2B19Script,
    'l3p19': getL3P19Script,
    'l3c19': getL3C19Script,
    'l3b19': getL3B19Script,
    'l2p20': getL2P20Script,
    'l2c20': getL2C20Script,
    'l2b20': getL2B20Script,
    'l3p20': getL3P20Script,
    'l3c20': getL3C20Script,
    'l3b20': getL3B20Script,
    'l2p21': getL2P21Script,
    'l2c21': getL2C21Script,
    'l2b21': getL2B21Script,
    'l3p21': getL3P21Script,
    'l3c21': getL3C21Script,
    'l3b21': getL3B21Script,
    'l2p22': getL2P22Script,
    'l2c22': getL2C22Script,
    'l2b22': getL2B22Script,
    'l3p22': getL3P22Script,
    'l3c22': getL3C22Script,
    'l3b22': getL3B22Script,
    'l2p23': getL2P23Script,
    'l2c23': getL2C23Script,
    'l2b23': getL2B23Script,
    'l3p23': getL3P23Script,
    'l3c23': getL3C23Script,
    'l3b23': getL3B23Script,
    'l2p24': getL2P24Script,
    'l2c24': getL2C24Script,
    'l2b24': getL2B24Script,
    'l3p24': getL3P24Script,
    'l3c24': getL3C24Script,
    'l3b24': getL3B24Script,
    'l2p25': getL2P25Script,
    'l2c25': getL2C25Script,
    'l2b25': getL2B25Script,
    'l3p25': getL3P25Script,
    'l3c25': getL3C25Script,
    'l3b25': getL3B25Script,
    'l2p26': getL2P26Script,
    'l2c26': getL2C26Script,
    'l2b26': getL2B26Script,
    'l3p26': getL3P26Script,
    'l3c26': getL3C26Script,
    'l3b26': getL3B26Script,
    'l2p27': getL2P27Script,
    'l2c27': getL2C27Script,
    'l2b27': getL2B27Script,
    'l3p27': getL3P27Script,
    'l3c27': getL3C27Script,
    'l3b27': getL3B27Script,
    'l2p28': getL2P28Script,
    'l3p28': getL3P28Script,
    'l3c28': getL3C28Script,
    'l3b28': getL3B28Script,
    'l2c28': getL2C28Script,
    'l2b28': getL2B28Script,
    'l2p29': getL2P29Script,
    'l2c29': getL2C29Script,
    'l2b29': getL2B29Script,
    'l3p29': getL3P29Script,
    'l3c29': getL3C29Script,
    'l3b29': getL3B29Script,
    'l2p30': getL2P30Script,
    'l2c30': getL2C30Script,
    'l2b30': getL2B30Script,
    'l3p30': getL3P30Script,
    'l3c30': getL3C30Script,
    'l3b30': getL3B30Script,
    'l2p31': getL2P31Script,
    'l2c31': getL2C31Script,
    'l2b31': getL2B31Script,
    'l3p31': getL3P31Script,
    'l3c31': getL3C31Script,
    'l3b31': getL3B31Script,
    'l2p32': getL2P32Script,
    'l2c32': getL2C32Script,
    'l2b32': getL2B32Script,
    'l3p32': getL3P32Script,
    'l3c32': getL3C32Script,
    'l3b32': getL3B32Script,
    'l3p33': getL3P33Script,
    'l3c33': getL3C33Script,
    'l3b33': getL3B33Script,
    'l2p34': getL2P34Script,
    'l2c34': getL2C34Script,
    'l2b34': getL2B34Script,
    'l3p34': getL3P34Script,
    'l3c34': getL3C34Script,
    'l3b34': getL3B34Script,
    'l2p35': getL2P35Script,
    'l2c35': getL2C35Script,
    'l2b35': getL2B35Script,
    'l3p35': getL3P35Script,
    'l3c35': getL3C35Script,
    'l3b35': getL3B35Script,
    'l2p36': getL2P36Script,
    'l2c36': getL2C36Script,
    'l2b36': getL2B36Script,
    'l3p36': getL3P36Script,
    'l3c36': getL3C36Script,
    'l3b36': getL3B36Script,
    'l2p37': getL2P37Script,
    'l2c37': getL2C37Script,
    'l2b37': getL2B37Script,
    'l3p37': getL3P37Script,
    'l3c37': getL3C37Script,
    'l3b37': getL3B37Script,
    'l2p38': getL2P38Script,
    'l2c38': getL2C38Script,
    'l2b38': getL2B38Script,
    'l3p38': getL3P38Script,
    'l3c38': getL3C38Script,
    'l3b38': getL3B38Script,
};

const LEVEL1_NORMALIZE_ALL_LESSONS = LEVEL1_NORMALIZATION_ENABLED;

const withSingleOption = (node: DialogNode | undefined, option: { id: string; label: string; nextNodeId: string }) => {
    if (!node) return;
    node.options = [option];
};

const normalizeScriptForLevel1 = (script: Record<string, DialogNode>): Record<string, DialogNode> => {
    const normalized = Object.fromEntries(
        Object.entries(script)
            .filter(([id]) => !id.startsWith('enrich_'))
            .map(([id, node]) => [id, { ...node, options: node.options ? [...node.options] : undefined }])
    ) as Record<string, DialogNode>;

    const root = normalized[LEVEL1_FLOW_NODE_IDS.root];
    const misconception = normalized[LEVEL1_FLOW_NODE_IDS.misconception];
    const correct = normalized[LEVEL1_FLOW_NODE_IDS.correct];
    const checkpoint = normalized[LEVEL1_FLOW_NODE_IDS.checkpoint];
    const checkpointWrong = normalized[LEVEL1_FLOW_NODE_IDS.checkpointWrong];
    const checkpointCorrect = normalized[LEVEL1_FLOW_NODE_IDS.checkpointCorrect];
    const discovery = normalized[LEVEL1_FLOW_NODE_IDS.discovery];
    const complete = normalized[LEVEL1_FLOW_NODE_IDS.complete];

    if (!root || !complete) {
        return normalized;
    }

    const toCorrect = correct ? LEVEL1_FLOW_NODE_IDS.correct : checkpoint ? LEVEL1_FLOW_NODE_IDS.checkpoint : discovery ? LEVEL1_FLOW_NODE_IDS.discovery : LEVEL1_FLOW_NODE_IDS.complete;
    const toCheckpoint = checkpoint ? LEVEL1_FLOW_NODE_IDS.checkpoint : discovery ? LEVEL1_FLOW_NODE_IDS.discovery : LEVEL1_FLOW_NODE_IDS.complete;
    const toDiscovery = discovery ? LEVEL1_FLOW_NODE_IDS.discovery : LEVEL1_FLOW_NODE_IDS.complete;

    const rootPositive = root.options?.find(o => o.sentiment === 'positive') ?? root.options?.[0];
    const rootMisconception = root.options?.find(o => o.nextNodeId === LEVEL1_FLOW_NODE_IDS.misconception)
        ?? root.options?.find(o => o.nextNodeId !== (rootPositive?.nextNodeId ?? ''));

    const rootOptions = [] as NonNullable<DialogNode['options']>;
    if (rootPositive) {
        rootOptions.push({ ...rootPositive, nextNodeId: toCorrect });
    }
    if (misconception && rootMisconception) {
        rootOptions.push({ ...rootMisconception, nextNodeId: LEVEL1_FLOW_NODE_IDS.misconception });
    }
    if (rootOptions.length > 0) {
        root.options = rootOptions.slice(0, 2);
    }

    if (misconception) {
        withSingleOption(misconception, {
            id: 'misconception_continue',
            label: LEVEL1_LABELS.continue,
            nextNodeId: toCorrect,
        });
    }

    if (correct) {
        withSingleOption(correct, {
            id: 'to_checkpoint',
            label: LEVEL1_LABELS.checkpoint,
            nextNodeId: toCheckpoint,
        });
    }

    if (checkpoint) {
        const cpPositive = checkpoint.options?.find(o => o.sentiment === 'positive') ?? checkpoint.options?.[0];
        const cpNegative = checkpoint.options?.find(o => o.sentiment !== 'positive' && o.id !== cpPositive?.id)
            ?? checkpoint.options?.find(o => o.id !== cpPositive?.id);

        const cpOptions = [] as NonNullable<DialogNode['options']>;
        if (cpPositive) {
            cpOptions.push({ ...cpPositive, nextNodeId: checkpointCorrect ? LEVEL1_FLOW_NODE_IDS.checkpointCorrect : toDiscovery });
        }
        if (cpNegative) {
            cpOptions.push({ ...cpNegative, nextNodeId: checkpointWrong ? LEVEL1_FLOW_NODE_IDS.checkpointWrong : (checkpointCorrect ? LEVEL1_FLOW_NODE_IDS.checkpointCorrect : toDiscovery) });
        }
        if (cpOptions.length > 0) {
            checkpoint.options = cpOptions.slice(0, 2);
        }
    }

    if (checkpointWrong) {
        withSingleOption(checkpointWrong, {
            id: 'checkpoint_retry',
            label: LEVEL1_LABELS.retry,
            nextNodeId: checkpointCorrect ? LEVEL1_FLOW_NODE_IDS.checkpointCorrect : toDiscovery,
        });
    }

    if (checkpointCorrect) {
        withSingleOption(checkpointCorrect, {
            id: 'to_discovery',
            label: LEVEL1_LABELS.discovery,
            nextNodeId: toDiscovery,
        });
    }

    if (discovery) {
        withSingleOption(discovery, {
            id: 'to_complete',
            label: LEVEL1_LABELS.complete,
            nextNodeId: LEVEL1_FLOW_NODE_IDS.complete,
        });
    }

    complete.options = [];
    return normalized;
};

export const LESSON_SCRIPTS: Record<string, ScriptFactory> = Object.fromEntries(
    Object.entries(BASE_LESSON_SCRIPTS).map(([lessonId, factory]) => [
        lessonId,
        () => {
            const bigIdeaNumber = Number.parseInt(lessonId.slice(1), 10);
            const shouldNormalizeStructure = LEVEL1_NORMALIZE_ALL_LESSONS && bigIdeaNumber >= 21;

            const baseScript = (
                LEVEL1_NORMALIZE_ALL_LESSONS
                    ? factory
                    : BI16_TO_25_IDS.has(lessonId)
                        ? enrichScriptForAdvancedBigIdeas(lessonId, factory)
                        : factory
            )();

            return shouldNormalizeStructure
                ? normalizeScriptForLevel1(baseScript)
                : baseScript;
        },
    ])
) as Record<string, ScriptFactory>;

// --- Lesson Registry ---
export const LESSON_REGISTRY: LessonMeta[] = [
    // Big Idea 1: "Why Do Things Move?"
    { id: 'p1', title: 'Push, Pull, Slide', subtitle: 'Forces that start and stop motion', discipline: 'physics', bigIdea: 1, bigIdeaTitle: 'Why Do Things Move?', icon: '🏎️', accentColor: 'indigo', crossLinks: ['c1', 'b1'] },
    { id: 'c1', title: 'Particles on the Move', subtitle: 'Heat makes molecules dance', discipline: 'chemistry', bigIdea: 1, bigIdeaTitle: 'Why Do Things Move?', icon: '🔬', accentColor: 'emerald', crossLinks: ['p1', 'b1'] },
    { id: 'b1', title: 'Muscles & Bones', subtitle: 'How your body creates movement', discipline: 'biology', bigIdea: 1, bigIdeaTitle: 'Why Do Things Move?', icon: '💪', accentColor: 'rose', crossLinks: ['p1', 'c1'] },

    // Big Idea 2: "What Is Everything Made Of?"
    { id: 'p2', title: 'States of Matter', subtitle: 'Solid, liquid, gas under energy', discipline: 'physics', bigIdea: 2, bigIdeaTitle: 'What Is Everything Made Of?', icon: '🧊', accentColor: 'indigo', crossLinks: ['c2', 'b2'] },
    { id: 'c2', title: 'Atoms & Molecules', subtitle: 'Building blocks of everything', discipline: 'chemistry', bigIdea: 2, bigIdeaTitle: 'What Is Everything Made Of?', icon: '⚛️', accentColor: 'emerald', crossLinks: ['p2', 'b2'] },
    { id: 'b2', title: 'Cells: Life\'s Bricks', subtitle: 'The building blocks of living things', discipline: 'biology', bigIdea: 2, bigIdeaTitle: 'What Is Everything Made Of?', icon: '🧫', accentColor: 'rose', crossLinks: ['p2', 'c2'] },

    // Big Idea 3: "Where Does Energy Come From?"
    { id: 'p3', title: 'Energy Ramp', subtitle: 'Potential, kinetic, and transformation', discipline: 'physics', bigIdea: 3, bigIdeaTitle: 'Where Does Energy Come From?', icon: '⚡', accentColor: 'indigo', crossLinks: ['c3', 'b3'] },
    { id: 'c3', title: 'Chemical Reactions', subtitle: 'Bond-breaking and bond-making energy', discipline: 'chemistry', bigIdea: 3, bigIdeaTitle: 'Where Does Energy Come From?', icon: '🧪', accentColor: 'emerald', crossLinks: ['p3', 'b3'] },
    { id: 'b3', title: 'Food Chains', subtitle: 'How energy flows through life', discipline: 'biology', bigIdea: 3, bigIdeaTitle: 'Where Does Energy Come From?', icon: '🌿', accentColor: 'rose', crossLinks: ['p3', 'c3'] },

    // Big Idea 4: "How Do We Sense the World?"
    { id: 'p4', title: 'Sound Waves', subtitle: 'Vibrations that carry through materials', discipline: 'physics', bigIdea: 4, bigIdeaTitle: 'How Do We Sense the World?', icon: '🔊', accentColor: 'indigo', crossLinks: ['c4', 'b4'] },
    { id: 'c4', title: 'Light & Color', subtitle: 'Electromagnetic waves and absorption', discipline: 'chemistry', bigIdea: 4, bigIdeaTitle: 'How Do We Sense the World?', icon: '🌈', accentColor: 'emerald', crossLinks: ['p4', 'b4'] },
    { id: 'b4', title: 'Eyes, Ears & Nerves', subtitle: 'Your body\'s sensor network', discipline: 'biology', bigIdea: 4, bigIdeaTitle: 'How Do We Sense the World?', icon: '🧠', accentColor: 'rose', crossLinks: ['p4', 'c4'] },

    // Big Idea 5: "How Can a Small Force Do a Big Job?"
    { id: 'p5', title: 'Levers & Balance', subtitle: 'Multiplying force with distance', discipline: 'physics', bigIdea: 5, bigIdeaTitle: 'How Can a Small Force Do a Big Job?', icon: '⚖️', accentColor: 'indigo', crossLinks: ['c5', 'b5'] },
    { id: 'c5', title: 'Dissolving & Saturation', subtitle: 'Limits of mixing and soda fizz', discipline: 'chemistry', bigIdea: 5, bigIdeaTitle: 'How Can a Small Force Do a Big Job?', icon: '🥤', accentColor: 'emerald', crossLinks: ['p5', 'b5'] },
    { id: 'b5', title: 'Homeostasis', subtitle: 'Your body\'s thermostat system', discipline: 'biology', bigIdea: 5, bigIdeaTitle: 'How Can a Small Force Do a Big Job?', icon: '🌡️', accentColor: 'rose', crossLinks: ['p5', 'c5'] },

    // Big Idea 6: "Why Do Things Float or Sink?"
    { id: 'p6', title: 'Density & Buoyancy', subtitle: 'Why things float or sink', discipline: 'physics', bigIdea: 6, bigIdeaTitle: 'Why Do Things Float or Sink?', icon: '🚢', accentColor: 'indigo', crossLinks: ['c6', 'b6'] },
    { id: 'c6', title: 'Mixtures & Separation', subtitle: 'Separating substances by properties', discipline: 'chemistry', bigIdea: 6, bigIdeaTitle: 'Why Do Things Float or Sink?', icon: '🧫', accentColor: 'emerald', crossLinks: ['p6', 'b6'] },
    { id: 'b6', title: 'How Fish Breathe', subtitle: 'Gills extracting dissolved oxygen', discipline: 'biology', bigIdea: 6, bigIdeaTitle: 'Why Do Things Float or Sink?', icon: '🐟', accentColor: 'rose', crossLinks: ['p6', 'c6'] },

    // Big Idea 7: "How Does Electricity Work?"
    { id: 'p7', title: 'Circuits & Current', subtitle: 'Series and parallel circuits', discipline: 'physics', bigIdea: 7, bigIdeaTitle: 'How Does Electricity Work?', icon: '⚡', accentColor: 'indigo', crossLinks: ['c7', 'b7'] },
    { id: 'c7', title: 'Batteries & Chemical Energy', subtitle: 'How batteries convert chemical to electrical energy', discipline: 'chemistry', bigIdea: 7, bigIdeaTitle: 'How Does Electricity Work?', icon: '🔋', accentColor: 'emerald', crossLinks: ['p7', 'b7'] },
    { id: 'b7', title: 'Nerve Signals', subtitle: 'Your body\'s electrical messaging system', discipline: 'biology', bigIdea: 7, bigIdeaTitle: 'How Does Electricity Work?', icon: '🧠', accentColor: 'rose', crossLinks: ['p7', 'c7'] },

    // Big Idea 8: "Why Does Weather Change?"
    { id: 'p8', title: 'Heat Transfer', subtitle: 'Conduction, convection, and radiation', discipline: 'physics', bigIdea: 8, bigIdeaTitle: 'Why Does Weather Change?', icon: '🔥', accentColor: 'indigo', crossLinks: ['c8', 'b8'] },
    { id: 'c8', title: 'The Water Cycle', subtitle: 'Journey of a water drop', discipline: 'chemistry', bigIdea: 8, bigIdeaTitle: 'Why Does Weather Change?', icon: '💧', accentColor: 'emerald', crossLinks: ['p8', 'b8'] },
    { id: 'b8', title: 'Animal Adaptations', subtitle: 'Survival strategies for extreme weather', discipline: 'biology', bigIdea: 8, bigIdeaTitle: 'Why Does Weather Change?', icon: '🦊', accentColor: 'rose', crossLinks: ['p8', 'c8'] },

    // Big Idea 9: "How Do Things Grow?"
    { id: 'p9', title: 'Measuring Change', subtitle: 'Graphs, rates, and scaling', discipline: 'physics', bigIdea: 9, bigIdeaTitle: 'How Do Things Grow?', icon: '📈', accentColor: 'indigo', crossLinks: ['c9', 'b9'] },
    { id: 'c9', title: 'Nutrients & Elements', subtitle: 'The building blocks life needs to grow', discipline: 'chemistry', bigIdea: 9, bigIdeaTitle: 'How Do Things Grow?', icon: '🌱', accentColor: 'emerald', crossLinks: ['p9', 'b9'] },
    { id: 'b9', title: 'Cell Division', subtitle: 'How one cell becomes two', discipline: 'biology', bigIdea: 9, bigIdeaTitle: 'How Do Things Grow?', icon: '🔬', accentColor: 'rose', crossLinks: ['p9', 'c9'] },

    // Big Idea 10: "How Do We Protect Our Planet?"
    { id: 'p10', title: 'Renewable Energy', subtitle: 'Solar, wind, and hydroelectric power', discipline: 'physics', bigIdea: 10, bigIdeaTitle: 'How Do We Protect Our Planet?', icon: '🌍', accentColor: 'indigo', crossLinks: ['c10', 'b10'] },
    { id: 'c10', title: 'Air Pollution', subtitle: 'The invisible blanket warming Earth', discipline: 'chemistry', bigIdea: 10, bigIdeaTitle: 'How Do We Protect Our Planet?', icon: '🏭', accentColor: 'emerald', crossLinks: ['p10', 'b10'] },
    { id: 'b10', title: 'Ecosystems & Biodiversity', subtitle: 'Food webs, species, and the web of life', discipline: 'biology', bigIdea: 10, bigIdeaTitle: 'How Do We Protect Our Planet?', icon: '🐺', accentColor: 'rose', crossLinks: ['p10', 'c10'] },

    // Big Idea 11: "How Do We Stay Healthy?"
    { id: 'p11', title: 'The Pumping Heart', subtitle: 'Blood pressure and flow dynamics', discipline: 'physics', bigIdea: 11, bigIdeaTitle: 'How Do We Stay Healthy?', icon: '🫀', accentColor: 'indigo', crossLinks: ['c11', 'b11'] },
    { id: 'c11', title: 'Acids, Bases & pH', subtitle: 'Chemical balance in the body', discipline: 'chemistry', bigIdea: 11, bigIdeaTitle: 'How Do We Stay Healthy?', icon: '🧪', accentColor: 'emerald', crossLinks: ['p11', 'b11'] },
    { id: 'b11', title: 'Immune Defense', subtitle: 'How your body identifies invaders', discipline: 'biology', bigIdea: 11, bigIdeaTitle: 'How Do We Stay Healthy?', icon: '🛡️', accentColor: 'rose', crossLinks: ['p11', 'c11'] },

    // Big Idea 12: "How Do Hidden Rules Shape Big Patterns?"
    { id: 'p12', title: 'Gravity & Orbits', subtitle: 'Falling sideways through space', discipline: 'physics', bigIdea: 12, bigIdeaTitle: 'How Do Hidden Rules Shape Big Patterns?', icon: '🌌', accentColor: 'indigo', crossLinks: ['c12', 'b12'] },
    { id: 'c12', title: 'Periodic Table Patterns', subtitle: 'Electron structure and element behavior', discipline: 'chemistry', bigIdea: 12, bigIdeaTitle: 'How Do Hidden Rules Shape Big Patterns?', icon: '⚛️', accentColor: 'emerald', crossLinks: ['p12', 'b12'] },
    { id: 'b12', title: 'Natural Selection', subtitle: 'How traits spread across generations', discipline: 'biology', bigIdea: 12, bigIdeaTitle: 'How Do Hidden Rules Shape Big Patterns?', icon: '🦋', accentColor: 'rose', crossLinks: ['p12', 'c12'] },

    // Big Idea 13: "How Does Structure Shape Function?"
    { id: 'p13', title: 'Gears & Pulleys', subtitle: 'How mechanical structure controls force and speed', discipline: 'physics', bigIdea: 13, bigIdeaTitle: 'How Does Structure Shape Function?', icon: '⚙️', accentColor: 'indigo', crossLinks: ['c13', 'b13'] },
    { id: 'c13', title: 'Polymers & Materials', subtitle: 'How molecular structure changes material behavior', discipline: 'chemistry', bigIdea: 13, bigIdeaTitle: 'How Does Structure Shape Function?', icon: '🧵', accentColor: 'emerald', crossLinks: ['p13', 'b13'] },
    { id: 'b13', title: 'Photosynthesis Engine', subtitle: 'How leaf structures convert light into biomass', discipline: 'biology', bigIdea: 13, bigIdeaTitle: 'How Does Structure Shape Function?', icon: '🌿', accentColor: 'rose', crossLinks: ['p13', 'c13'] },

    // Big Idea 14: "How Is Information Coded and Transmitted?"
    { id: 'p14', title: 'Waves & Signals', subtitle: 'Analog and digital information transfer', discipline: 'physics', bigIdea: 14, bigIdeaTitle: 'How Is Information Coded and Transmitted?', icon: '📡', accentColor: 'indigo', crossLinks: ['c14', 'b14'] },
    { id: 'c14', title: 'Chemical Bonding Code', subtitle: 'How electron rules build molecules', discipline: 'chemistry', bigIdea: 14, bigIdeaTitle: 'How Is Information Coded and Transmitted?', icon: '🔗', accentColor: 'emerald', crossLinks: ['p14', 'b14'] },
    { id: 'b14', title: 'DNA & Genetics', subtitle: 'Life\'s four-letter information system', discipline: 'biology', bigIdea: 14, bigIdeaTitle: 'How Is Information Coded and Transmitted?', icon: '🧬', accentColor: 'rose', crossLinks: ['p14', 'c14'] },

    // Big Idea 15: "How Do Systems Find Balance?"
    { id: 'p15', title: 'Pendulum & Resonance', subtitle: 'Oscillation, damping, and timing', discipline: 'physics', bigIdea: 15, bigIdeaTitle: 'How Do Systems Find Balance?', icon: '⏱️', accentColor: 'indigo', crossLinks: ['c15', 'b15'] },
    { id: 'c15', title: 'Chemical Equilibrium', subtitle: 'Dynamic balance in reversible reactions', discipline: 'chemistry', bigIdea: 15, bigIdeaTitle: 'How Do Systems Find Balance?', icon: '⚗️', accentColor: 'emerald', crossLinks: ['p15', 'b15'] },
    { id: 'b15', title: 'Predator-Prey Cycles', subtitle: 'Ecological oscillations and stability', discipline: 'biology', bigIdea: 15, bigIdeaTitle: 'How Do Systems Find Balance?', icon: '🐺', accentColor: 'rose', crossLinks: ['p15', 'c15'] },

    // Big Idea 16: "How Do Magnets Help Us Navigate and Build Machines?"
    { id: 'p16', title: 'Magnets & Navigation', subtitle: 'Compass direction and magnetic fields', discipline: 'physics', bigIdea: 16, bigIdeaTitle: 'How Do Magnets Help Us Navigate and Build Machines?', icon: '🧭', accentColor: 'indigo', crossLinks: ['c16', 'b16'] },
    { id: 'c16', title: 'Magnetic Materials', subtitle: 'Why only some materials respond strongly', discipline: 'chemistry', bigIdea: 16, bigIdeaTitle: 'How Do Magnets Help Us Navigate and Build Machines?', icon: '🧲', accentColor: 'emerald', crossLinks: ['p16', 'b16'] },
    { id: 'b16', title: 'Migration Sensing', subtitle: 'How animals combine navigation cues', discipline: 'biology', bigIdea: 16, bigIdeaTitle: 'How Do Magnets Help Us Navigate and Build Machines?', icon: '🕊️', accentColor: 'rose', crossLinks: ['p16', 'c16'] },

    // Big Idea 17: "How Do Structures Stay Standing?"
    { id: 'p17', title: 'Structures & Loads', subtitle: 'Support geometry and force paths', discipline: 'physics', bigIdea: 17, bigIdeaTitle: 'How Do Structures Stay Standing?', icon: '🏗️', accentColor: 'indigo', crossLinks: ['c17', 'b17'] },
    { id: 'c17', title: 'Construction Materials', subtitle: 'Concrete, steel, and composite behavior', discipline: 'chemistry', bigIdea: 17, bigIdeaTitle: 'How Do Structures Stay Standing?', icon: '🧱', accentColor: 'emerald', crossLinks: ['p17', 'b17'] },
    { id: 'b17', title: 'Bone Strength Design', subtitle: 'How living structures balance mass and strength', discipline: 'biology', bigIdea: 17, bigIdeaTitle: 'How Do Structures Stay Standing?', icon: '🦴', accentColor: 'rose', crossLinks: ['p17', 'c17'] },

    // Big Idea 18: "How Do Rivers Shape the Land?"
    { id: 'p18', title: 'River Flow & Erosion', subtitle: 'Speed-driven transport and deposition', discipline: 'physics', bigIdea: 18, bigIdeaTitle: 'How Do Rivers Shape the Land?', icon: '🌊', accentColor: 'indigo', crossLinks: ['c18', 'b18'] },
    { id: 'c18', title: 'Dissolved River Chemistry', subtitle: 'Invisible ions and watershed chemistry', discipline: 'chemistry', bigIdea: 18, bigIdeaTitle: 'How Do Rivers Shape the Land?', icon: '💧', accentColor: 'emerald', crossLinks: ['p18', 'b18'] },
    { id: 'b18', title: 'River Habitat Webs', subtitle: 'Flow zones and ecological niches', discipline: 'biology', bigIdea: 18, bigIdeaTitle: 'How Do Rivers Shape the Land?', icon: '🐟', accentColor: 'rose', crossLinks: ['p18', 'c18'] },

    // Big Idea 19: "How Does Soil Support Life?"
    { id: 'p19', title: 'Soil Physics', subtitle: 'Porosity, drainage, and aeration', discipline: 'physics', bigIdea: 19, bigIdeaTitle: 'How Does Soil Support Life?', icon: '🪨', accentColor: 'indigo', crossLinks: ['c19', 'b19'] },
    { id: 'c19', title: 'Soil Chemistry', subtitle: 'pH and nutrient availability', discipline: 'chemistry', bigIdea: 19, bigIdeaTitle: 'How Does Soil Support Life?', icon: '🌱', accentColor: 'emerald', crossLinks: ['p19', 'b19'] },
    { id: 'b19', title: 'Soil Biodiversity', subtitle: 'Decomposers and nutrient cycling', discipline: 'biology', bigIdea: 19, bigIdeaTitle: 'How Does Soil Support Life?', icon: '🪱', accentColor: 'rose', crossLinks: ['p19', 'c19'] },

    // Big Idea 20: "How Do Lenses Change What We See?"
    { id: 'p20', title: 'Lens Ray Physics', subtitle: 'Refraction, focus, and magnification', discipline: 'physics', bigIdea: 20, bigIdeaTitle: 'How Do Lenses Change What We See?', icon: '🔍', accentColor: 'indigo', crossLinks: ['c20', 'b20'] },
    { id: 'c20', title: 'Optical Materials', subtitle: 'Refractive index and lens chemistry', discipline: 'chemistry', bigIdea: 20, bigIdeaTitle: 'How Do Lenses Change What We See?', icon: '🧪', accentColor: 'emerald', crossLinks: ['p20', 'b20'] },
    { id: 'b20', title: 'Eye Focusing System', subtitle: 'Accommodation and biological optics', discipline: 'biology', bigIdea: 20, bigIdeaTitle: 'How Do Lenses Change What We See?', icon: '👁️', accentColor: 'rose', crossLinks: ['p20', 'c20'] },

    // Big Idea 21: "How Do Cycles Keep Systems Alive?"
    { id: 'p21', title: 'Tidal Cycles', subtitle: 'Orbital forcing and repeating sea-level change', discipline: 'physics', bigIdea: 21, bigIdeaTitle: 'How Do Cycles Keep Systems Alive?', icon: '🌙', accentColor: 'indigo', crossLinks: ['c21', 'b21'] },
    { id: 'c21', title: 'Carbon Cycle Chemistry', subtitle: 'Reservoir exchange and chemical flux balance', discipline: 'chemistry', bigIdea: 21, bigIdeaTitle: 'How Do Cycles Keep Systems Alive?', icon: '♻️', accentColor: 'emerald', crossLinks: ['p21', 'b21'] },
    { id: 'b21', title: 'Respiration Cycles', subtitle: 'Regulated ATP production and metabolic turnover', discipline: 'biology', bigIdea: 21, bigIdeaTitle: 'How Do Cycles Keep Systems Alive?', icon: '🫁', accentColor: 'rose', crossLinks: ['p21', 'c21'] },

    // Big Idea 22: "How Do Waves Help Us See the Invisible?"
    { id: 'p22', title: 'Seismic Wave Mapping', subtitle: 'Using wave paths to infer hidden layers', discipline: 'physics', bigIdea: 22, bigIdeaTitle: 'How Do Waves Help Us See the Invisible?', icon: '📳', accentColor: 'indigo', crossLinks: ['c22', 'b22'] },
    { id: 'c22', title: 'Spectroscopy Fingerprints', subtitle: 'Element identity from wavelength signatures', discipline: 'chemistry', bigIdea: 22, bigIdeaTitle: 'How Do Waves Help Us See the Invisible?', icon: '🌈', accentColor: 'emerald', crossLinks: ['p22', 'b22'] },
    { id: 'b22', title: 'Ultrasound Imaging', subtitle: 'Echo timing to reconstruct internal structure', discipline: 'biology', bigIdea: 22, bigIdeaTitle: 'How Do Waves Help Us See the Invisible?', icon: '🩺', accentColor: 'rose', crossLinks: ['p22', 'c22'] },

    // Big Idea 23: "How Do Materials Break and Recover?"
    { id: 'p23', title: 'Stress and Fracture', subtitle: 'Fatigue, concentration, and crack growth', discipline: 'physics', bigIdea: 23, bigIdeaTitle: 'How Do Materials Break and Recover?', icon: '🪓', accentColor: 'indigo', crossLinks: ['c23', 'b23'] },
    { id: 'c23', title: 'Corrosion and Protection', subtitle: 'Electrochemical degradation and prevention', discipline: 'chemistry', bigIdea: 23, bigIdeaTitle: 'How Do Materials Break and Recover?', icon: '🧲', accentColor: 'emerald', crossLinks: ['p23', 'b23'] },
    { id: 'b23', title: 'Wound Healing', subtitle: 'Phased tissue repair and regeneration', discipline: 'biology', bigIdea: 23, bigIdeaTitle: 'How Do Materials Break and Recover?', icon: '🩹', accentColor: 'rose', crossLinks: ['p23', 'c23'] },

    // Big Idea 24: "How Do Networks Deliver What Matters?"
    { id: 'p24', title: 'Flow Networks', subtitle: 'Pressure, resistance, and branch throughput', discipline: 'physics', bigIdea: 24, bigIdeaTitle: 'How Do Networks Deliver What Matters?', icon: '🚰', accentColor: 'indigo', crossLinks: ['c24', 'b24'] },
    { id: 'c24', title: 'Reaction Networks', subtitle: 'Pathway bottlenecks and catalytic rerouting', discipline: 'chemistry', bigIdea: 24, bigIdeaTitle: 'How Do Networks Deliver What Matters?', icon: '🧬', accentColor: 'emerald', crossLinks: ['p24', 'b24'] },
    { id: 'b24', title: 'Vascular Transport', subtitle: 'Xylem/phloem pathways and delivery control', discipline: 'biology', bigIdea: 24, bigIdeaTitle: 'How Do Networks Deliver What Matters?', icon: '🌿', accentColor: 'rose', crossLinks: ['p24', 'c24'] },

    // Big Idea 25: "How Can Tiny Changes Cause Big Effects?"
    { id: 'p25', title: 'Chaos in Motion', subtitle: 'Sensitivity to initial conditions', discipline: 'physics', bigIdea: 25, bigIdeaTitle: 'How Can Tiny Changes Cause Big Effects?', icon: '🌀', accentColor: 'indigo', crossLinks: ['c25', 'b25'] },
    { id: 'c25', title: 'Chain Reactions', subtitle: 'Propagation, inhibition, and amplification', discipline: 'chemistry', bigIdea: 25, bigIdeaTitle: 'How Can Tiny Changes Cause Big Effects?', icon: '🔥', accentColor: 'emerald', crossLinks: ['p25', 'b25'] },
    { id: 'b25', title: 'Mutation Cascades', subtitle: 'Small variants scaling into population shifts', discipline: 'biology', bigIdea: 25, bigIdeaTitle: 'How Can Tiny Changes Cause Big Effects?', icon: '🧬', accentColor: 'rose', crossLinks: ['p25', 'c25'] },
    { id: 'p26', title: 'Hot Side, Cold Side', subtitle: 'Warm air rises, cool air rushes in — wind!', discipline: 'physics', bigIdea: 26, bigIdeaTitle: 'How Do We Predict Weather?', icon: '☀️', accentColor: 'indigo', crossLinks: ['c26', 'b26'] },
    { id: 'c26', title: 'Cloud Factory', subtitle: 'Water goes up invisible, comes down as rain', discipline: 'chemistry', bigIdea: 26, bigIdeaTitle: 'How Do We Predict Weather?', icon: '☁️', accentColor: 'emerald', crossLinks: ['p26', 'b26'] },
    { id: 'b26', title: 'Animal Weather Reporters', subtitle: 'Animals sense storms before we do', discipline: 'biology', bigIdea: 26, bigIdeaTitle: 'How Do We Predict Weather?', icon: '🐦', accentColor: 'rose', crossLinks: ['p26', 'c26'] },
    { id: 'p27', title: 'Chew, Squeeze, Push!', subtitle: 'Your body uses forces to break food apart', discipline: 'physics', bigIdea: 27, bigIdeaTitle: 'How Does Food Become Usable Energy?', icon: '⚙️', accentColor: 'indigo', crossLinks: ['c27', 'b27'] },
    { id: 'c27', title: 'The Body\'s Chemistry Set', subtitle: 'Enzymes are molecular scissors that cut food', discipline: 'chemistry', bigIdea: 27, bigIdeaTitle: 'How Does Food Become Usable Energy?', icon: '🧪', accentColor: 'emerald', crossLinks: ['p27', 'b27'] },
    { id: 'b27', title: 'The Food Tube', subtitle: 'Organs team up in a 9-meter pipeline', discipline: 'biology', bigIdea: 27, bigIdeaTitle: 'How Does Food Become Usable Energy?', icon: '🫁', accentColor: 'rose', crossLinks: ['p27', 'c27'] },
    { id: 'p28', title: 'The Body Pump', subtitle: 'How lungs, muscles, and nerves use physics together', discipline: 'physics', bigIdea: 28, bigIdeaTitle: 'How Do Body Systems Work Together?', icon: '⚡', accentColor: 'indigo', crossLinks: ['c28', 'b28'] },
    { id: 'c28', title: 'Chemical Messengers', subtitle: 'How hormones carry signals through your blood', discipline: 'chemistry', bigIdea: 28, bigIdeaTitle: 'How Do Body Systems Work Together?', icon: '🧪', accentColor: 'emerald', crossLinks: ['p28', 'b28'] },
    { id: 'b28', title: 'Team Body', subtitle: 'How your organs work together like a relay team', discipline: 'biology', bigIdea: 28, bigIdeaTitle: 'How Do Body Systems Work Together?', icon: '🫀', accentColor: 'rose', crossLinks: ['p28', 'c28'] },
    { id: 'p29', title: 'Contact Networks', subtitle: 'How one sick person starts a chain of spread', discipline: 'physics', bigIdea: 29, bigIdeaTitle: 'How Do Diseases Spread and Stop?', icon: '🕸️', accentColor: 'indigo', crossLinks: ['c29', 'b29'] },
    { id: 'c29', title: 'Germ Busters', subtitle: 'How soap and disinfectants destroy germs', discipline: 'chemistry', bigIdea: 29, bigIdeaTitle: 'How Do Diseases Spread and Stop?', icon: '🧴', accentColor: 'emerald', crossLinks: ['p29', 'b29'] },
    { id: 'b29', title: 'The Germ Fighters', subtitle: 'How your immune army battles invaders', discipline: 'biology', bigIdea: 29, bigIdeaTitle: 'How Do Diseases Spread and Stop?', icon: '💉', accentColor: 'rose', crossLinks: ['p29', 'c29'] },
    { id: 'p30', title: 'The Medicine Race', subtitle: 'How medicine travels from your stomach to the right place', discipline: 'physics', bigIdea: 30, bigIdeaTitle: 'How Do Medicines Reach the Right Place?', icon: '⚡', accentColor: 'indigo', crossLinks: ['c30', 'b30'] },
    { id: 'c30', title: 'Pill Power', subtitle: 'How coatings control when medicine is released', discipline: 'chemistry', bigIdea: 30, bigIdeaTitle: 'How Do Medicines Reach the Right Place?', icon: '💊', accentColor: 'emerald', crossLinks: ['p30', 'b30'] },
    { id: 'b30', title: 'Lock and Key', subtitle: 'How your cells recognize the right medicine', discipline: 'biology', bigIdea: 30, bigIdeaTitle: 'How Do Medicines Reach the Right Place?', icon: '🔑', accentColor: 'rose', crossLinks: ['p30', 'c30'] },
    { id: 'p31', title: 'Downhill Flow', subtitle: 'How gravity pushes water through a city', discipline: 'physics', bigIdea: 31, bigIdeaTitle: 'How Do Cities Move Water and Waste?', icon: '🏗️', accentColor: 'indigo', crossLinks: ['c31', 'b31'] },
    { id: 'c31', title: 'Clean Water', subtitle: 'How chemicals make dirty water safe to drink', discipline: 'chemistry', bigIdea: 31, bigIdeaTitle: 'How Do Cities Move Water and Waste?', icon: '💧', accentColor: 'emerald', crossLinks: ['p31', 'b31'] },
    { id: 'b31', title: 'Invisible Enemies', subtitle: 'How germs in water make people sick', discipline: 'biology', bigIdea: 31, bigIdeaTitle: 'How Do Cities Move Water and Waste?', icon: '🦠', accentColor: 'rose', crossLinks: ['p31', 'c31'] },
    { id: 'p32', title: 'Particle Drift', subtitle: 'How particle size controls airflow and danger', discipline: 'physics', bigIdea: 32, bigIdeaTitle: 'How Does Air Quality Affect Breathing?', icon: '💨', accentColor: 'indigo', crossLinks: ['c32', 'b32'] },
    { id: 'c32', title: 'Smog Reactions', subtitle: 'How sunlight turns exhaust into dangerous ozone', discipline: 'chemistry', bigIdea: 32, bigIdeaTitle: 'How Does Air Quality Affect Breathing?', icon: '🌫️', accentColor: 'emerald', crossLinks: ['p32', 'b32'] },
    { id: 'b32', title: 'Breathing Under Siege', subtitle: 'How pollution particles damage your lungs', discipline: 'biology', bigIdea: 32, bigIdeaTitle: 'How Does Air Quality Affect Breathing?', icon: '🫁', accentColor: 'rose', crossLinks: ['p32', 'c32'] },

    // Big Idea 33: "How Do Ecosystems Support Human Life?"
    { id: 'p33', title: 'The Energy Ladder', subtitle: 'Sunlight shrinks 90% at every step', discipline: 'physics', bigIdea: 33, bigIdeaTitle: 'How Do Ecosystems Support Human Life?', icon: '🌞', accentColor: 'indigo', crossLinks: ['c33', 'b33'] },
    { id: 'c33', title: 'Nature\'s Recycling Loop', subtitle: 'Atoms get used over and over forever', discipline: 'chemistry', bigIdea: 33, bigIdeaTitle: 'How Do Ecosystems Support Human Life?', icon: '🍂', accentColor: 'emerald', crossLinks: ['p33', 'b33'] },
    { id: 'b33', title: 'Nature\'s Free Gifts', subtitle: 'Clean air, water, and food for free', discipline: 'biology', bigIdea: 33, bigIdeaTitle: 'How Do Ecosystems Support Human Life?', icon: '🐝', accentColor: 'rose', crossLinks: ['p33', 'c33'] },

    // Big Idea 34: "How Do Farms Feed a Growing World?"
    { id: 'p34', title: 'Water on the Move', subtitle: 'Getting water to roots without wasting it', discipline: 'physics', bigIdea: 34, bigIdeaTitle: 'How Do Farms Feed a Growing World?', icon: '💧', accentColor: 'indigo', crossLinks: ['c34', 'b34'] },
    { id: 'c34', title: 'Plant Food Chemistry', subtitle: 'Feeding crops without poisoning rivers', discipline: 'chemistry', bigIdea: 34, bigIdeaTitle: 'How Do Farms Feed a Growing World?', icon: '🧪', accentColor: 'emerald', crossLinks: ['p34', 'b34'] },
    { id: 'b34', title: 'The Farm Team', subtitle: 'Bees, worms, and pests decide the harvest', discipline: 'biology', bigIdea: 34, bigIdeaTitle: 'How Do Farms Feed a Growing World?', icon: '🐝', accentColor: 'rose', crossLinks: ['p34', 'c34'] },

    // Big Idea 35: "How Can We Turn Waste Into Resources?"
    { id: 'p35', title: 'The Sorting Machine', subtitle: 'Magnets, air, and density pull trash apart', discipline: 'physics', bigIdea: 35, bigIdeaTitle: 'How Can We Turn Waste Into Resources?', icon: '🧲', accentColor: 'indigo', crossLinks: ['c35', 'b35'] },
    { id: 'c35', title: 'Melt and Remake', subtitle: 'Why metal recycles forever but plastic does not', discipline: 'chemistry', bigIdea: 35, bigIdeaTitle: 'How Can We Turn Waste Into Resources?', icon: '🔥', accentColor: 'emerald', crossLinks: ['p35', 'b35'] },
    { id: 'b35', title: 'The Compost Crew', subtitle: 'Microbes turn scraps into soil', discipline: 'biology', bigIdea: 35, bigIdeaTitle: 'How Can We Turn Waste Into Resources?', icon: '🪱', accentColor: 'rose', crossLinks: ['p35', 'c35'] },

    // Big Idea 36: "How Do We Make Water Safe to Drink?"
    { id: 'p36', title: 'Trapped by the Filter', subtitle: 'Hole size decides what gets caught', discipline: 'physics', bigIdea: 36, bigIdeaTitle: 'How Do We Make Water Safe to Drink?', icon: '🕳️', accentColor: 'indigo', crossLinks: ['c36', 'b36'] },
    { id: 'c36', title: 'Chlorine Patrol', subtitle: 'Chemistry destroys what filters miss', discipline: 'chemistry', bigIdea: 36, bigIdeaTitle: 'How Do We Make Water Safe to Drink?', icon: '🧴', accentColor: 'emerald', crossLinks: ['p36', 'b36'] },
    { id: 'b36', title: 'Water Detectives', subtitle: 'Growing invisible germs until you can count them', discipline: 'biology', bigIdea: 36, bigIdeaTitle: 'How Do We Make Water Safe to Drink?', icon: '🔬', accentColor: 'rose', crossLinks: ['p36', 'c36'] },
    { id: 'l2p38', title: 'How Hard to Correct', subtitle: 'Correction = gain x error, and weaving means the gain is too high', discipline: 'physics', bigIdea: 38, bigIdeaTitle: 'How Do Robots Sense and Act?', icon: '🤖', accentColor: 'indigo', crossLinks: ['p38', 'l2c38'], level: 2 },
    { id: 'l2c38', title: 'Why a Camera Sees a Remote', subtitle: 'A sensor is a door with a height limit, not a dimmer that fades out', discipline: 'chemistry', bigIdea: 38, bigIdeaTitle: 'How Do Robots Sense and Act?', icon: '📡', accentColor: 'emerald', crossLinks: ['c38', 'l2p38'], level: 2 },
    { id: 'l2b38', title: "A Bat's Call and Its Echo", subtitle: 'You cannot look again until the last look comes back', discipline: 'biology', bigIdea: 38, bigIdeaTitle: 'How Do Robots Sense and Act?', icon: '🦇', accentColor: 'rose', crossLinks: ['b38', 'l2c38'], level: 2 },
    { id: 'l3p38', title: 'When the Correction Is Late', subtitle: 'One step of delay halves the gain you are allowed to use', discipline: 'physics', bigIdea: 38, bigIdeaTitle: 'How Do Robots Sense and Act?', icon: '⏱️', accentColor: 'indigo', crossLinks: ['l2p38', 'l3c38'], level: 3 },
    { id: 'l3c38', title: 'The Price of a Steady Reading', subtitle: 'A count wobbles by its own square root, and averaging costs the square', discipline: 'chemistry', bigIdea: 38, bigIdeaTitle: 'How Do Robots Sense and Act?', icon: '📊', accentColor: 'emerald', crossLinks: ['l2c38', 'l3p38'], level: 3 },
    { id: 'l3b38', title: 'The Muscle That Deafens a Bat', subtitle: 'A bat cannot look without shouting, so it cannot look without being heard', discipline: 'biology', bigIdea: 38, bigIdeaTitle: 'How Do Robots Sense and Act?', icon: '👂', accentColor: 'rose', crossLinks: ['l2b38', 'l3b38'], level: 3 },
    { id: 'l2p37', title: 'How Big a Lake You Need', subtitle: 'Energy is weight times height, and gravity turns out to be a very weak store', discipline: 'physics', bigIdea: 37, bigIdeaTitle: 'How Do We Store Energy for Later?', icon: '⛰️', accentColor: 'indigo', crossLinks: ['p37', 'l2c37'], level: 2 },
    { id: 'l2c37', title: 'What a Battery Label Means', subtitle: 'The big number is charge, and only charge times voltage is energy', discipline: 'chemistry', bigIdea: 37, bigIdeaTitle: 'How Do We Store Energy for Later?', icon: '🔋', accentColor: 'emerald', crossLinks: ['c37', 'l2p37'], level: 2 },
    { id: 'l2b37', title: "The Body's Two Fuel Stores", subtitle: 'Glycogen is stored with three times its weight in water, so fat wins by 8.5', discipline: 'biology', bigIdea: 37, bigIdeaTitle: 'How Do We Store Energy for Later?', icon: '🍞', accentColor: 'rose', crossLinks: ['b37', 'l2c37'], level: 2 },
    { id: 'l3p37', title: 'The Pipe Between Two Lakes', subtitle: 'A store is a round trip, so every efficiency is squared and the pipe paid twice', discipline: 'physics', bigIdea: 37, bigIdeaTitle: 'How Do We Store Energy for Later?', icon: '🌊', accentColor: 'indigo', crossLinks: ['l2p37', 'l3b37'], level: 3 },
    { id: 'l3c37', title: 'The Lithium in a Phone Battery', subtitle: 'A 4 Ah cell holds one gram of lithium, and the other 59 store nothing', discipline: 'chemistry', bigIdea: 37, bigIdeaTitle: 'How Do We Store Energy for Later?', icon: '⚡', accentColor: 'emerald', crossLinks: ['l2c37', 'l3p37'], level: 3 },
    { id: 'l3b37', title: 'The Path From Fat to Muscle', subtitle: 'Five steps and four membranes cap the fat at 430 watts, whatever is stored', discipline: 'biology', bigIdea: 37, bigIdeaTitle: 'How Do We Store Energy for Later?', icon: '🏃', accentColor: 'rose', crossLinks: ['l2b37', 'l3c37'], level: 3 },
    { id: 'l2p36', title: 'How Much Filter a Town Needs', subtitle: 'Finer holes pass less water, so the finest filter needs 250 times the area', discipline: 'physics', bigIdea: 36, bigIdeaTitle: 'How Do We Make Water Safe to Drink?', icon: '🚰', accentColor: 'indigo', crossLinks: ['p36', 'l2c36'], level: 2 },
    { id: 'l2c36', title: 'The Chlorine the Water Eats', subtitle: 'Only what is left after the demand can kill anything', discipline: 'chemistry', bigIdea: 36, bigIdeaTitle: 'How Do We Make Water Safe to Drink?', icon: '🧪', accentColor: 'emerald', crossLinks: ['c36', 'l2p36'], level: 2 },
    { id: 'l3p36', title: 'A Filter Bed Fills Up', subtitle: 'The run is a capacity divided by a rate, and the flow cancels out of it', discipline: 'physics', bigIdea: 36, bigIdeaTitle: 'How Do We Make Water Safe to Drink?', icon: '🚰', accentColor: 'indigo', crossLinks: ['l2p36', 'l3b36'], level: 3 },
    { id: 'l3c36', title: 'A Chlorine Contact Tank', subtitle: 'Killing is a rate, so a tank buys concentration multiplied by time', discipline: 'chemistry', bigIdea: 36, bigIdeaTitle: 'How Do We Make Water Safe to Drink?', icon: '🧪', accentColor: 'emerald', crossLinks: ['l2c36', 'l3p36'], level: 3 },
    { id: 'l3b36', title: 'Germs Clumped on a Particle', subtitle: 'A dot is one clump, and the clump that hides them also shelters them', discipline: 'biology', bigIdea: 36, bigIdeaTitle: 'How Do We Make Water Safe to Drink?', icon: '🧫', accentColor: 'rose', crossLinks: ['l2b36', 'l3c36'], level: 3 },
    { id: 'l2b36', title: 'What a Clean Test Proves', subtitle: 'One dot is the smallest reading, so zero is short for a volume', discipline: 'biology', bigIdea: 36, bigIdeaTitle: 'How Do We Make Water Safe to Drink?', icon: '🧫', accentColor: 'rose', crossLinks: ['b36', 'l2c36'], level: 2 },

    // Big Idea 37: "How Do We Store Energy for Later?"
    { id: 'p37', title: 'Save It for Later', subtitle: 'Pumping water uphill to store energy', discipline: 'physics', bigIdea: 37, bigIdeaTitle: 'How Do We Store Energy for Later?', icon: '⛰️', accentColor: 'indigo', crossLinks: ['c37', 'b37'] },
    { id: 'c37', title: 'Inside a Battery', subtitle: 'A chemical reaction waiting to happen', discipline: 'chemistry', bigIdea: 37, bigIdeaTitle: 'How Do We Store Energy for Later?', icon: '🔋', accentColor: 'emerald', crossLinks: ['p37', 'b37'] },
    { id: 'b37', title: 'Your Body\'s Battery', subtitle: 'Fast glycogen and huge fat reserves', discipline: 'biology', bigIdea: 37, bigIdeaTitle: 'How Do We Store Energy for Later?', icon: '🍞', accentColor: 'rose', crossLinks: ['p37', 'c37'] },

    // Big Idea 38: "How Do Robots Sense and Act?"
    { id: 'p38', title: 'The Feedback Loop', subtitle: 'Sense, compare, correct, repeat', discipline: 'physics', bigIdea: 38, bigIdeaTitle: 'How Do Robots Sense and Act?', icon: '🔁', accentColor: 'indigo', crossLinks: ['c38', 'b38'] },
    { id: 'c38', title: 'Materials That Sense', subtitle: 'Turning light and heat into electricity', discipline: 'chemistry', bigIdea: 38, bigIdeaTitle: 'How Do Robots Sense and Act?', icon: '📡', accentColor: 'emerald', crossLinks: ['p38', 'b38'] },
    { id: 'b38', title: 'Nature\'s Robots', subtitle: 'Animals ran this loop first', discipline: 'biology', bigIdea: 38, bigIdeaTitle: 'How Do Robots Sense and Act?', icon: '🦇', accentColor: 'rose', crossLinks: ['p38', 'c38'] },

    // Big Idea 39: "How Do Computers Use Logic to Solve Problems?"
    { id: 'p39', title: 'On, Off, Answer', subtitle: 'Switches and gates make every decision', discipline: 'physics', bigIdea: 39, bigIdeaTitle: 'How Do Computers Use Logic to Solve Problems?', icon: '🔌', accentColor: 'indigo', crossLinks: ['c39', 'b39'] },
    { id: 'c39', title: 'The Magic Middle', subtitle: 'Silicon: not quite conductor, not quite insulator', discipline: 'chemistry', bigIdea: 39, bigIdeaTitle: 'How Do Computers Use Logic to Solve Problems?', icon: '🔬', accentColor: 'emerald', crossLinks: ['p39', 'b39'] },
    { id: 'b39', title: 'Brain Circuits', subtitle: 'Neurons fire all-or-nothing, and they learn', discipline: 'biology', bigIdea: 39, bigIdeaTitle: 'How Do Computers Use Logic to Solve Problems?', icon: '🧠', accentColor: 'rose', crossLinks: ['p39', 'c39'] },

    // Big Idea 40: "How Do We Use Data to Know What Is True?"
    { id: 'p40', title: 'Measure It Again', subtitle: 'Every measurement has wiggle room', discipline: 'physics', bigIdea: 40, bigIdeaTitle: 'How Do We Use Data to Know What Is True?', icon: '📏', accentColor: 'indigo', crossLinks: ['c40', 'b40'] },
    { id: 'c40', title: 'The Fair Test', subtitle: 'Change one thing, keep the rest the same', discipline: 'chemistry', bigIdea: 40, bigIdeaTitle: 'How Do We Use Data to Know What Is True?', icon: '⚗️', accentColor: 'emerald', crossLinks: ['p40', 'b40'] },
    { id: 'b40', title: 'Follow the Evidence', subtitle: 'Sample size decides what you can claim', discipline: 'biology', bigIdea: 40, bigIdeaTitle: 'How Do We Use Data to Know What Is True?', icon: '🔍', accentColor: 'rose', crossLinks: ['p40', 'c40'] },

    // Big Idea 41: "How Do Patterns and Probability Guide Decisions?"
    { id: 'p41', title: 'Rolling the Dice', subtitle: 'Many random tries make a reliable pattern', discipline: 'physics', bigIdea: 41, bigIdeaTitle: 'How Do Patterns and Probability Guide Decisions?', icon: '🎲', accentColor: 'indigo', crossLinks: ['c41', 'b41'] },
    { id: 'c41', title: 'Lucky Collisions', subtitle: 'Why reactions need luck as well as energy', discipline: 'chemistry', bigIdea: 41, bigIdeaTitle: 'How Do Patterns and Probability Guide Decisions?', icon: '💥', accentColor: 'emerald', crossLinks: ['p41', 'b41'] },
    { id: 'b41', title: 'Chance and Inheritance', subtitle: 'How probability decides which traits appear', discipline: 'biology', bigIdea: 41, bigIdeaTitle: 'How Do Patterns and Probability Guide Decisions?', icon: '👀', accentColor: 'rose', crossLinks: ['p41', 'c41'] },

    // Big Idea 42: "How Does Sports Science Improve Performance?"
    { id: 'p42', title: 'Follow Through', subtitle: 'Why a longer push sends the ball faster', discipline: 'physics', bigIdea: 42, bigIdeaTitle: 'How Does Sports Science Improve Performance?', icon: '⚽', accentColor: 'indigo', crossLinks: ['c42', 'b42'] },
    { id: 'c42', title: 'Sweat and Salt', subtitle: 'Why water alone does not rehydrate you', discipline: 'chemistry', bigIdea: 42, bigIdeaTitle: 'How Does Sports Science Improve Performance?', icon: '💧', accentColor: 'emerald', crossLinks: ['p42', 'b42'] },
    { id: 'b42', title: 'Rest and Rebuild', subtitle: 'Muscles grow on the days you rest', discipline: 'biology', bigIdea: 42, bigIdeaTitle: 'How Does Sports Science Improve Performance?', icon: '💪', accentColor: 'rose', crossLinks: ['p42', 'c42'] },

    // Big Idea 43: "How Do We Design for Safety and Accessibility?"
    { id: 'p43', title: 'Softening the Blow', subtitle: 'A longer stop means a gentler force', discipline: 'physics', bigIdea: 43, bigIdeaTitle: 'How Do We Design for Safety and Accessibility?', icon: '🛡️', accentColor: 'indigo', crossLinks: ['c43', 'b43'] },
    { id: 'c43', title: 'Materials That Protect', subtitle: 'Why helmet foam works by being crushed', discipline: 'chemistry', bigIdea: 43, bigIdeaTitle: 'How Do We Design for Safety and Accessibility?', icon: '⛑️', accentColor: 'emerald', crossLinks: ['p43', 'b43'] },
    { id: 'b43', title: 'Designed for Everyone', subtitle: 'Why the average person does not exist', discipline: 'biology', bigIdea: 43, bigIdeaTitle: 'How Do We Design for Safety and Accessibility?', icon: '♿', accentColor: 'rose', crossLinks: ['p43', 'c43'] },

    // Big Idea 44: "How Do Everyday Materials Get Their Properties?"
    { id: 'p44', title: 'Bend, Scratch, Break', subtitle: 'Why hard is not the same as tough', discipline: 'physics', bigIdea: 44, bigIdeaTitle: 'How Do Everyday Materials Get Their Properties?', icon: '🔨', accentColor: 'indigo', crossLinks: ['c44', 'b44'] },
    { id: 'c44', title: 'Same Atoms, Different Material', subtitle: 'How carbon makes both pencil lead and diamond', discipline: 'chemistry', bigIdea: 44, bigIdeaTitle: 'How Do Everyday Materials Get Their Properties?', icon: '💎', accentColor: 'emerald', crossLinks: ['p44', 'b44'] },
    { id: 'b44', title: "Nature's Layered Armour", subtitle: 'How a shell beats a solid block of the same mineral', discipline: 'biology', bigIdea: 44, bigIdeaTitle: 'How Do Everyday Materials Get Their Properties?', icon: '🐚', accentColor: 'rose', crossLinks: ['p44', 'c44'] },

    // Big Idea 45: "How Do We Manage Noise and Protect Hearing?"
    { id: 'p45', title: 'Turning Down the Volume', subtitle: 'Why doubling your distance quarters the sound', discipline: 'physics', bigIdea: 45, bigIdeaTitle: 'How Do We Manage Noise and Protect Hearing?', icon: '🔉', accentColor: 'indigo', crossLinks: ['c45', 'b45'] },
    { id: 'c45', title: 'Sound-Soaking Materials', subtitle: 'Why soft panels beat solid walls for echoes', discipline: 'chemistry', bigIdea: 45, bigIdeaTitle: 'How Do We Manage Noise and Protect Hearing?', icon: '🧽', accentColor: 'emerald', crossLinks: ['p45', 'b45'] },
    { id: 'b45', title: 'Inside Your Ear', subtitle: 'The tiny hair cells that never grow back', discipline: 'biology', bigIdea: 45, bigIdeaTitle: 'How Do We Manage Noise and Protect Hearing?', icon: '👂', accentColor: 'rose', crossLinks: ['p45', 'c45'] },

    // Big Idea 46: "How Do Color and Perception Work in Design?"
    { id: 'p46', title: 'Mixing Light', subtitle: 'Why red and green light make yellow', discipline: 'physics', bigIdea: 46, bigIdeaTitle: 'How Do Color and Perception Work in Design?', icon: '🔦', accentColor: 'indigo', crossLinks: ['c46', 'b46'] },
    { id: 'c46', title: 'Why Colours Fade', subtitle: 'What sunlight does to a poster', discipline: 'chemistry', bigIdea: 46, bigIdeaTitle: 'How Do Color and Perception Work in Design?', icon: '🖼️', accentColor: 'emerald', crossLinks: ['p46', 'b46'] },
    { id: 'b46', title: 'How Your Eyes See Colour', subtitle: 'Why three colours are enough', discipline: 'biology', bigIdea: 46, bigIdeaTitle: 'How Do Color and Perception Work in Design?', icon: '👁️', accentColor: 'rose', crossLinks: ['p46', 'c46'] },

    // Big Idea 47: "How Do Species Share Habitats?"
    { id: 'p47', title: 'Room to Live', subtitle: 'Why territory size decides how many fit', discipline: 'physics', bigIdea: 47, bigIdeaTitle: 'How Do Species Share Habitats?', icon: '🌳', accentColor: 'indigo', crossLinks: ['c47', 'b47'] },
    { id: 'c47', title: 'Smell Messages', subtitle: 'How a scent mark works while you sleep', discipline: 'chemistry', bigIdea: 47, bigIdeaTitle: 'How Do Species Share Habitats?', icon: '🦊', accentColor: 'emerald', crossLinks: ['p47', 'b47'] },
    { id: 'b47', title: 'Sharing Without Fighting', subtitle: 'How five bird species share one tree', discipline: 'biology', bigIdea: 47, bigIdeaTitle: 'How Do Species Share Habitats?', icon: '🐦', accentColor: 'rose', crossLinks: ['p47', 'c47'] },

    // Big Idea 48: "How Do We Keep Track of Wildlife?"
    { id: 'p48', title: 'Where to Put the Camera', subtitle: 'Why one camera never finds the whole wood', discipline: 'physics', bigIdea: 48, bigIdeaTitle: 'How Do We Keep Track of Wildlife?', icon: '📷', accentColor: 'indigo', crossLinks: ['c48', 'b48'] },
    { id: 'c48', title: 'Traces in the Water', subtitle: 'Finding an animal you have never seen', discipline: 'chemistry', bigIdea: 48, bigIdeaTitle: 'How Do We Keep Track of Wildlife?', icon: '💧', accentColor: 'emerald', crossLinks: ['p48', 'b48'] },
    { id: 'b48', title: 'Counting What You Cannot See', subtitle: 'Why one count tells you almost nothing', discipline: 'biology', bigIdea: 48, bigIdeaTitle: 'How Do We Keep Track of Wildlife?', icon: '🦋', accentColor: 'rose', crossLinks: ['p48', 'c48'] },

    // Big Idea 49: "How Do We Use Earth Resources Responsibly?"
    { id: 'p49', title: 'The Cost of Digging', subtitle: 'Why the same mine costs more every year', discipline: 'physics', bigIdea: 49, bigIdeaTitle: 'How Do We Use Earth Resources Responsibly?', icon: '⛏️', accentColor: 'indigo', crossLinks: ['c49', 'b49'] },
    { id: 'c49', title: 'From Rock to Metal', subtitle: 'Getting the metal out of a bucket of rock', discipline: 'chemistry', bigIdea: 49, bigIdeaTitle: 'How Do We Use Earth Resources Responsibly?', icon: '🔥', accentColor: 'emerald', crossLinks: ['p49', 'b49'] },
    { id: 'b49', title: 'Healing the Land', subtitle: 'Why putting it back takes decades', discipline: 'biology', bigIdea: 49, bigIdeaTitle: 'How Do We Use Earth Resources Responsibly?', icon: '🌱', accentColor: 'rose', crossLinks: ['p49', 'c49'] },

    // Big Idea 50: "How Do Satellites Help Life on Earth?"
    { id: 'p50', title: 'Eyes in the Sky', subtitle: 'Why no satellite can do everything', discipline: 'physics', bigIdea: 50, bigIdeaTitle: 'How Do Satellites Help Life on Earth?', icon: '🛰️', accentColor: 'indigo', crossLinks: ['c50', 'b50'] },
    { id: 'c50', title: 'Built for Space', subtitle: 'Surviving twenty years with nobody to fix you', discipline: 'chemistry', bigIdea: 50, bigIdeaTitle: 'How Do Satellites Help Life on Earth?', icon: '✨', accentColor: 'emerald', crossLinks: ['p50', 'b50'] },
    { id: 'b50', title: 'Watching Life from Space', subtitle: 'Measuring the home, not the animals', discipline: 'biology', bigIdea: 50, bigIdeaTitle: 'How Do Satellites Help Life on Earth?', icon: '🌍', accentColor: 'rose', crossLinks: ['p50', 'c50'] },

    // --- Level 2 (grades 6-8) ---
    // Appended after every Level 1 lesson so the Level 1 running order is
    // untouched; the hub groups by bigIdea, so it still appears under Big Idea 33.
    { id: 'l2p1', title: 'Force, Mass and Acceleration', subtitle: 'Net force first, then divide', discipline: 'physics', bigIdea: 1, bigIdeaTitle: 'Why Do Things Move?', icon: '🧮', accentColor: 'indigo', crossLinks: ['p1'], level: 2 },
    { id: 'l2c1', title: 'How Much Heat?', subtitle: 'Why water is so stubborn', discipline: 'chemistry', bigIdea: 1, bigIdeaTitle: 'Why Do Things Move?', icon: '🔥', accentColor: 'emerald', crossLinks: ['c1', 'l2p1'], level: 2 },
    { id: 'l2b1', title: 'The Lever in Your Arm', subtitle: 'Why your bicep pulls eight times the load', discipline: 'biology', bigIdea: 1, bigIdeaTitle: 'Why Do Things Move?', icon: '💪', accentColor: 'rose', crossLinks: ['b1', 'l2p1'], level: 2 },

    // Big Idea 1 -- Level 3 (grades 9-12)
    { id: 'l3p1', title: 'Forces on a Slope', subtitle: 'Vectors, components, and why mass cancels', discipline: 'physics', bigIdea: 1, bigIdeaTitle: 'Why Do Things Move?', icon: '📐', accentColor: 'indigo', crossLinks: ['l2p1'], level: 3 },
    { id: 'l3c1', title: 'The Energy a Thermometer Cannot See', subtitle: 'Latent heat and the heating curve', discipline: 'chemistry', bigIdea: 1, bigIdeaTitle: 'Why Do Things Move?', icon: '🌡️', accentColor: 'emerald', crossLinks: ['l2c1', 'l3p1'], level: 3 },
    { id: 'l3b1', title: 'The Body as an Engine', subtitle: 'Work, efficiency, and how sweat carries heat away', discipline: 'biology', bigIdea: 1, bigIdeaTitle: 'Why Do Things Move?', icon: '🏃', accentColor: 'rose', crossLinks: ['l2b1', 'l3c1'], level: 3 },

    // Big Idea 2 -- Level 2 (grades 6-8)
    { id: 'l2p2', title: 'What Is It Made Of?', subtitle: 'Density as a fingerprint', discipline: 'physics', bigIdea: 2, bigIdeaTitle: 'What Is Everything Made Of?', icon: '⚖️', accentColor: 'indigo', crossLinks: ['p2'], level: 2 },
    { id: 'l2c2', title: 'What Does an Atom Weigh?', subtitle: 'Relative masses and formula mass', discipline: 'chemistry', bigIdea: 2, bigIdeaTitle: 'What Is Everything Made Of?', icon: '🧮', accentColor: 'emerald', crossLinks: ['c2', 'l2p2'], level: 2 },
    { id: 'l2b2', title: 'Why Cells Are Small', subtitle: 'Surface area against volume', discipline: 'biology', bigIdea: 2, bigIdeaTitle: 'What Is Everything Made Of?', icon: '🔬', accentColor: 'rose', crossLinks: ['b2', 'l2c2'], level: 2 },

    // Big Idea 2 -- Level 3 (grades 9-12)
    { id: 'l3p2', title: 'When Density Stops Working', subtitle: 'Gas laws, kelvin, and pV/T', discipline: 'physics', bigIdea: 2, bigIdeaTitle: 'What Is Everything Made Of?', icon: '🎈', accentColor: 'indigo', crossLinks: ['l2p2'], level: 3 },
    { id: 'l3c2', title: 'Counting the Uncountable', subtitle: 'The mole, and weighing out atoms', discipline: 'chemistry', bigIdea: 2, bigIdeaTitle: 'What Is Everything Made Of?', icon: '🔢', accentColor: 'emerald', crossLinks: ['l2c2', 'l3p2'], level: 3 },
    { id: 'l3b2', title: 'Why 6/L Was Not the Whole Story', subtitle: 'Diffusion time, and the size limit it puts on a cell', discipline: 'biology', bigIdea: 2, bigIdeaTitle: 'What Is Everything Made Of?', icon: '🫁', accentColor: 'rose', crossLinks: ['l2b2', 'l3c2'], level: 3 },

    // Big Idea 3 -- Level 2 (grades 6-8)
    { id: 'l2p3', title: 'Balancing the Energy Books', subtitle: 'PE, KE, and the column you forgot', discipline: 'physics', bigIdea: 3, bigIdeaTitle: 'Where Does Energy Come From?', icon: '🎢', accentColor: 'indigo', crossLinks: ['p3'], level: 2 },
    { id: 'l2c3', title: "Measuring a Reaction's Energy", subtitle: 'Calorimetry, and why it always reads low', discipline: 'chemistry', bigIdea: 3, bigIdeaTitle: 'Where Does Energy Come From?', icon: '🔥', accentColor: 'emerald', crossLinks: ['c3', 'l2p3'], level: 2 },
    { id: 'l2b3', title: 'How Much Sunlight a Leaf Keeps', subtitle: 'The one per cent that feeds everything', discipline: 'biology', bigIdea: 3, bigIdeaTitle: 'Where Does Energy Come From?', icon: '🍃', accentColor: 'rose', crossLinks: ['b3', 'l2c3'], level: 2 },

    // Big Idea 3 -- Level 3 (grades 9-12)
    { id: 'l3p3', title: 'The Ceiling on Every Heat Engine', subtitle: 'Entropy, and the limit 1 − Tc/Th', discipline: 'physics', bigIdea: 3, bigIdeaTitle: 'Where Does Energy Come From?', icon: '🌡️', accentColor: 'indigo', crossLinks: ['l2p3'], level: 3 },
    { id: 'l3c3', title: "Where a Fuel's Energy Really Is", subtitle: 'Bond energies, and why breaking costs', discipline: 'chemistry', bigIdea: 3, bigIdeaTitle: 'Where Does Energy Come From?', icon: '🔗', accentColor: 'emerald', crossLinks: ['l2c3', 'l3p3'], level: 3 },
    { id: 'l3b3', title: 'Why Life Pays in Small Change', subtitle: 'Why a cell spends ATP rather than glucose directly', discipline: 'biology', bigIdea: 3, bigIdeaTitle: 'Where Does Energy Come From?', icon: '🪙', accentColor: 'rose', crossLinks: ['l2b3', 'l3c3'], level: 3 },

    // Big Idea 4 -- Level 2 (grades 6-8)
    { id: 'l2p4', title: 'Why Bats Squeak So High', subtitle: 'The wave equation, and waves the size of prey', discipline: 'physics', bigIdea: 4, bigIdeaTitle: 'How Do We Sense the World?', icon: '🦇', accentColor: 'indigo', crossLinks: ['p4'], level: 2 },
    { id: 'l2c4', title: 'The Numbers Behind the Rainbow', subtitle: 'Wavelength to frequency, and how little we see', discipline: 'chemistry', bigIdea: 4, bigIdeaTitle: 'How Do We Sense the World?', icon: '🌈', accentColor: 'emerald', crossLinks: ['c4', 'l2p4'], level: 2 },
    { id: 'l2b4', title: 'We Notice Ratios, Not Amounts', subtitle: "Weber's rule and the just noticeable difference", discipline: 'biology', bigIdea: 4, bigIdeaTitle: 'How Do We Sense the World?', icon: '🧠', accentColor: 'rose', crossLinks: ['b4', 'l2c4'], level: 2 },

    // Big Idea 4 -- Level 3 (grades 9-12)
    { id: 'l3p4', title: 'Why Sound Races Through Steel', subtitle: 'v = √(B / ρ): stiffness compared with density', discipline: 'physics', bigIdea: 4, bigIdeaTitle: 'How Do We Sense the World?', icon: '🔔', accentColor: 'indigo', crossLinks: ['l2p4'], level: 3 },
    { id: 'l3c4', title: 'The Fourth Power That Colours the Sky', subtitle: 'Rayleigh scattering and the setting Sun', discipline: 'chemistry', bigIdea: 4, bigIdeaTitle: 'How Do We Sense the World?', icon: '🌅', accentColor: 'emerald', crossLinks: ['l2c4', 'l3p4'], level: 3 },
    { id: 'l3b4', title: 'Senses That Count in Powers of Ten', subtitle: 'Stacking Weber steps into a logarithm', discipline: 'biology', bigIdea: 4, bigIdeaTitle: 'How Do We Sense the World?', icon: '🎚️', accentColor: 'rose', crossLinks: ['l2b4', 'l3c4'], level: 3 },

    // Big Idea 5 -- Level 2 (grades 6-8)
    { id: 'l2p5', title: "The Lever's Bargain", subtitle: 'Work in = work out: trading force for distance', discipline: 'physics', bigIdea: 5, bigIdeaTitle: 'How Can a Small Force Do a Big Job?', icon: '🔧', accentColor: 'indigo', crossLinks: ['p5'], level: 2 },
    { id: 'l2c5', title: 'How Much Gas a Drink Can Hold', subtitle: "Henry's law: dissolved gas = k x pressure", discipline: 'chemistry', bigIdea: 5, bigIdeaTitle: 'How Can a Small Force Do a Big Job?', icon: '🫧', accentColor: 'emerald', crossLinks: ['c5', 'l2p5'], level: 2 },
    { id: 'l2b5', title: 'Why Sweat Works', subtitle: 'A heat budget in joules and grams', discipline: 'biology', bigIdea: 5, bigIdeaTitle: 'How Can a Small Force Do a Big Job?', icon: '💧', accentColor: 'rose', crossLinks: ['b5', 'l2c5'], level: 2 },

    // Big Idea 5 -- Level 3 (grades 9-12)
    { id: 'l3p5', title: 'Why a Jack Holds Its Load', subtitle: 'Friction, efficiency and self-locking', discipline: 'physics', bigIdea: 5, bigIdeaTitle: 'How Can a Small Force Do a Big Job?', icon: '🔩', accentColor: 'indigo', crossLinks: ['l2p5'], level: 3 },
    { id: 'l3c5', title: 'Why Warm Drinks Lose Their Fizz', subtitle: "van 't Hoff: the heat of dissolving sets the slope", discipline: 'chemistry', bigIdea: 5, bigIdeaTitle: 'How Can a Small Force Do a Big Job?', icon: '🌡️', accentColor: 'emerald', crossLinks: ['l2c5', 'l3p5'], level: 3 },
    { id: 'l3b5', title: 'The Gland and the Air', subtitle: 'The skin delivers heat and water; the air decides', discipline: 'biology', bigIdea: 5, bigIdeaTitle: 'How Can a Small Force Do a Big Job?', icon: '🥵', accentColor: 'rose', crossLinks: ['l2b5', 'l3c5'], level: 3 },

    // Big Idea 6 -- Level 2 (grades 6-8)
    { id: 'l2p6', title: 'How Much of an Iceberg Is Hidden?', subtitle: 'Fraction under water = object density / liquid density', discipline: 'physics', bigIdea: 6, bigIdeaTitle: 'Why Do Things Float or Sink?', icon: '🧊', accentColor: 'indigo', crossLinks: ['p6'], level: 2 },
    { id: 'l2c6', title: 'Sorting Plastic by Floating It', subtitle: 'Total mass over measured volume, up to saturation', discipline: 'chemistry', bigIdea: 6, bigIdeaTitle: 'Why Do Things Float or Sink?', icon: '♻️', accentColor: 'emerald', crossLinks: ['c6', 'l2p6'], level: 2 },
    { id: 'l2b6', title: 'How a Fish Hovers', subtitle: 'Average density and the swim bladder', discipline: 'biology', bigIdea: 6, bigIdeaTitle: 'Why Do Things Float or Sink?', icon: '🐟', accentColor: 'rose', crossLinks: ['b6', 'l2c6'], level: 2 },

    // Big Idea 6 -- Level 3 (grades 9-12)
    { id: 'l3p6', title: 'Where the Buoyant Force Comes From', subtitle: 'Pressure grows with depth; the difference is ρ x g x V', discipline: 'physics', bigIdea: 6, bigIdeaTitle: 'Why Do Things Float or Sink?', icon: '🎈', accentColor: 'indigo', crossLinks: ['l2p6'], level: 3 },
    { id: 'l3c6', title: 'Why Cold, Salty Water Sinks', subtitle: 'Temperature and salt compete to layer the ocean', discipline: 'chemistry', bigIdea: 6, bigIdeaTitle: 'Why Do Things Float or Sink?', icon: '🌊', accentColor: 'emerald', crossLinks: ['l2c6', 'l3p6'], level: 3 },
    { id: 'l3b6', title: "The Swim Bladder's Unstable Balance", subtitle: "Boyle's law and a balance that runs away", discipline: 'biology', bigIdea: 6, bigIdeaTitle: 'Why Do Things Float or Sink?', icon: '🐠', accentColor: 'rose', crossLinks: ['l2b6', 'l3c6'], level: 3 },

    // Big Idea 7 -- Level 2 (grades 6-8)
    { id: 'l2p7', title: 'Why Series Bulbs Glow at a Quarter', subtitle: 'Current = voltage / resistance, and energy each second = volts x amps', discipline: 'physics', bigIdea: 7, bigIdeaTitle: 'How Does Electricity Work?', icon: '💡', accentColor: 'indigo', crossLinks: ['p7'], level: 2 },
    { id: 'l2c7', title: 'Choosing Metals for a Battery', subtitle: 'Cell voltage from electrode potentials', discipline: 'chemistry', bigIdea: 7, bigIdeaTitle: 'How Does Electricity Work?', icon: '🍋', accentColor: 'emerald', crossLinks: ['c7', 'l2p7'], level: 2 },
    { id: 'l2b7', title: 'How an Electric Eel Makes 600 Volts', subtitle: 'Living cells stacked in series', discipline: 'biology', bigIdea: 7, bigIdeaTitle: 'How Does Electricity Work?', icon: '⚡', accentColor: 'rose', crossLinks: ['b7', 'l2c7'], level: 2 },

    // Big Idea 7 -- Level 3 (grades 9-12)
    { id: 'l3p7', title: 'Why a Battery Sags Under Load', subtitle: 'emf, internal resistance and V = ε − I x r', discipline: 'physics', bigIdea: 7, bigIdeaTitle: 'How Does Electricity Work?', icon: '🔋', accentColor: 'indigo', crossLinks: ['l2p7'], level: 3 },
    { id: 'l3c7', title: "Why a Battery's Voltage Fades", subtitle: 'The Nernst equation and the ion ratio Q', discipline: 'chemistry', bigIdea: 7, bigIdeaTitle: 'How Does Electricity Work?', icon: '📉', accentColor: 'emerald', crossLinks: ['l2c7', 'l3p7'], level: 3 },
    { id: 'l3b7', title: 'The Battery in Every Nerve Cell', subtitle: 'Equilibrium potentials from ion ratios', discipline: 'biology', bigIdea: 7, bigIdeaTitle: 'How Does Electricity Work?', icon: '🧠', accentColor: 'rose', crossLinks: ['l2b7', 'l3c7'], level: 3 },

    // Big Idea 8 -- Level 2 (grades 6-8)
    { id: 'l2p8', title: 'How Fast Heat Leaks', subtitle: 'Heat flow = k x A x ΔT / d', discipline: 'physics', bigIdea: 8, bigIdeaTitle: 'Why Does Weather Change?', icon: '🧱', accentColor: 'indigo', crossLinks: ['p8'], level: 2 },
    { id: 'l2c8', title: 'Why Cold Things Get Wet', subtitle: 'Relative humidity and the dew point', discipline: 'chemistry', bigIdea: 8, bigIdeaTitle: 'Why Does Weather Change?', icon: '💧', accentColor: 'emerald', crossLinks: ['c8', 'l2p8'], level: 2 },
    { id: 'l2b8', title: 'How Cold Can a Fox Get?', subtitle: 'A heat budget and the lower critical temperature', discipline: 'biology', bigIdea: 8, bigIdeaTitle: 'Why Does Weather Change?', icon: '🦊', accentColor: 'rose', crossLinks: ['b8', 'l2c8'], level: 2 },

    // Big Idea 8 -- Level 3 (grades 9-12)
    { id: 'l3p8', title: 'Why Double Glazing Works', subtitle: 'Resistances in series and the U-value', discipline: 'physics', bigIdea: 8, bigIdeaTitle: 'Why Does Weather Change?', icon: '🪟', accentColor: 'indigo', crossLinks: ['l2p8'], level: 3 },
    { id: 'l3c8', title: 'Why Clouds Have Flat Bottoms', subtitle: 'The lapse rate and the cloud base', discipline: 'chemistry', bigIdea: 8, bigIdeaTitle: 'Why Does Weather Change?', icon: '☁️', accentColor: 'emerald', crossLinks: ['l2c8', 'l3p8'], level: 3 },
    { id: 'l3b8', title: 'How a Fox Keeps Its Feet Cold', subtitle: 'Countercurrent heat exchange', discipline: 'biology', bigIdea: 8, bigIdeaTitle: 'Why Does Weather Change?', icon: '🐾', accentColor: 'rose', crossLinks: ['l2b8', 'l3c8'], level: 3 },

    // Big Idea 9 -- Level 2 (grades 6-8)
    { id: 'l2p9', title: 'Two Ways to Measure Growth', subtitle: 'Change, and percentage change', discipline: 'physics', bigIdea: 9, bigIdeaTitle: 'How Do Things Grow?', icon: '📈', accentColor: 'indigo', crossLinks: ['p9'], level: 2 },
    { id: 'l2c9', title: 'Reading a Bag of Plant Food', subtitle: 'Percentages by mass on a fertiliser label', discipline: 'chemistry', bigIdea: 9, bigIdeaTitle: 'How Do Things Grow?', icon: '🧪', accentColor: 'emerald', crossLinks: ['c9', 'l2p9'], level: 2 },
    { id: 'l2b9', title: 'How Many Doublings Make a Body?', subtitle: 'Cells = start x 2ⁿ', discipline: 'biology', bigIdea: 9, bigIdeaTitle: 'How Do Things Grow?', icon: '🧬', accentColor: 'rose', crossLinks: ['b9', 'l2c9'], level: 2 },

    // Big Idea 9 -- Level 3 (grades 9-12)
    { id: 'l3p9', title: 'Why Growth Slows Down', subtitle: 'The S-curve: r x N x (1 − N/K)', discipline: 'physics', bigIdea: 9, bigIdeaTitle: 'How Do Things Grow?', icon: '🌻', accentColor: 'indigo', crossLinks: ['l2p9', 'l2b9'], level: 3 },
    { id: 'l3c9', title: 'What the P and K Numbers Really Mean', subtitle: 'Oxides, formula masses and the law of the minimum', discipline: 'chemistry', bigIdea: 9, bigIdeaTitle: 'How Do Things Grow?', icon: '🌱', accentColor: 'emerald', crossLinks: ['l2c9', 'l3p9'], level: 3 },
    { id: 'l3b9', title: 'Timing the Cell Cycle', subtitle: 'Mitotic index and the hours a cell spends dividing', discipline: 'biology', bigIdea: 9, bigIdeaTitle: 'How Do Things Grow?', icon: '🔬', accentColor: 'rose', crossLinks: ['l2b9', 'l3c9'], level: 3 },

    // Big Idea 10 -- Level 2 (grades 6-8)
    { id: 'l2p10', title: 'How Many Solar Panels Power a Home?', subtitle: 'Efficiency, power and kilowatt-hours', discipline: 'physics', bigIdea: 10, bigIdeaTitle: 'How Do We Protect Our Planet?', icon: '🔆', accentColor: 'indigo', crossLinks: ['p10'], level: 2 },
    { id: 'l2c10', title: 'More Carbon Dioxide Than Fuel', subtitle: 'Mass of CO₂ = mass of carbon x 44 / 12', discipline: 'chemistry', bigIdea: 10, bigIdeaTitle: 'How Do We Protect Our Planet?', icon: '🏭', accentColor: 'emerald', crossLinks: ['c10', 'l2p10'], level: 2 },
    { id: 'l2b10', title: 'Which Meadow Is More Diverse?', subtitle: "Species richness and Simpson's diversity index", discipline: 'biology', bigIdea: 10, bigIdeaTitle: 'How Do We Protect Our Planet?', icon: '🌼', accentColor: 'rose', crossLinks: ['b10', 'l2c10'], level: 2 },

    // Big Idea 10 -- Level 3 (grades 9-12)
    { id: 'l3p10', title: 'Why Wind Speed Matters So Much', subtitle: 'Power in the wind = ½ x ρ x A x v³', discipline: 'physics', bigIdea: 10, bigIdeaTitle: 'How Do We Protect Our Planet?', icon: '💨', accentColor: 'indigo', crossLinks: ['l2p10', 'l2p3'], level: 3 },
    { id: 'l3c10', title: 'Where Does the CO₂ Go?', subtitle: 'ppm, the mole and the airborne fraction', discipline: 'chemistry', bigIdea: 10, bigIdeaTitle: 'How Do We Protect Our Planet?', icon: '🌊', accentColor: 'emerald', crossLinks: ['l2c10', 'l3c2'], level: 3 },
    { id: 'l3b10', title: 'How Much Habitat, How Many Species?', subtitle: 'The species-area relationship, S = c x A^z', discipline: 'biology', bigIdea: 10, bigIdeaTitle: 'How Do We Protect Our Planet?', icon: '🌲', accentColor: 'rose', crossLinks: ['l2b10', 'l3c10'], level: 3 },

    // Big Idea 11 -- Level 2 (grades 6-8)
    { id: 'l2p11', title: 'What the Blood Pressure Numbers Mean', subtitle: 'Pressure = ρ x g x h, and mmHg', discipline: 'physics', bigIdea: 11, bigIdeaTitle: 'How Do We Stay Healthy?', icon: '🩺', accentColor: 'indigo', crossLinks: ['p11'], level: 2 },
    { id: 'l2c11', title: 'Ten Times for Every Step', subtitle: 'Hydrogen ions, pH and dilution', discipline: 'chemistry', bigIdea: 11, bigIdeaTitle: 'How Do We Stay Healthy?', icon: '🍋', accentColor: 'emerald', crossLinks: ['c11', 'l2p11'], level: 2 },
    { id: 'l2b11', title: 'How Well Does a Vaccine Work?', subtitle: 'Risk and vaccine effectiveness', discipline: 'biology', bigIdea: 11, bigIdeaTitle: 'How Do We Stay Healthy?', icon: '💉', accentColor: 'rose', crossLinks: ['b11', 'l2c11'], level: 2 },

    // Big Idea 11 -- Level 3 (grades 9-12)
    { id: 'l3p11', title: 'Why Narrow Arteries Matter So Much', subtitle: 'Pressure drop = flow x resistance, and radius⁴', discipline: 'physics', bigIdea: 11, bigIdeaTitle: 'How Do We Stay Healthy?', icon: '🫀', accentColor: 'indigo', crossLinks: ['l2p11', 'l2p7'], level: 3 },
    { id: 'l3c11', title: 'How Blood Holds Its pH', subtitle: 'The bicarbonate buffer', discipline: 'chemistry', bigIdea: 11, bigIdeaTitle: 'How Do We Stay Healthy?', icon: '🫁', accentColor: 'emerald', crossLinks: ['l2c11', 'l3c2'], level: 3 },
    { id: 'l3b11', title: 'The Shape You Already Had', subtitle: 'Receptors, clonal selection and why a vaccine teaches nothing', discipline: 'biology', bigIdea: 11, bigIdeaTitle: 'How Do We Stay Healthy?', icon: '🧫', accentColor: 'rose', crossLinks: ['l2b11', 'l3c11'], level: 3 },

    // Big Idea 12 -- Level 2 (grades 6-8)
    { id: 'l2p12', title: 'Gravity by Distance', subtitle: 'The inverse-square law, from the centre out', discipline: 'physics', bigIdea: 12, bigIdeaTitle: 'How Do Hidden Rules Shape Big Patterns?', icon: '🚀', accentColor: 'indigo', crossLinks: ['p12'], level: 2 },
    { id: 'l2c12', title: 'Predicting a Missing Element', subtitle: 'Averaging the neighbours around a gap', discipline: 'chemistry', bigIdea: 12, bigIdeaTitle: 'How Do Hidden Rules Shape Big Patterns?', icon: '🔎', accentColor: 'emerald', crossLinks: ['c12', 'l2p12'], level: 2 },
    { id: 'l2b12', title: 'How Fast Can a Trait Spread?', subtitle: 'Survival rates, generation by generation', discipline: 'biology', bigIdea: 12, bigIdeaTitle: 'How Do Hidden Rules Shape Big Patterns?', icon: '🦋', accentColor: 'rose', crossLinks: ['b12', 'l2c12'], level: 2 },

    // Big Idea 12 -- Level 3 (grades 9-12)
    { id: 'l3p12', title: 'How Fast Must It Orbit?', subtitle: 'v = √(g x r), and Kepler\'s third law', discipline: 'physics', bigIdea: 12, bigIdeaTitle: 'How Do Hidden Rules Shape Big Patterns?', icon: '🔭', accentColor: 'indigo', crossLinks: ['l2p12', 'p12'], level: 3 },
    { id: 'l3c12', title: 'Why the Rows Are 2, 8, 8, 18', subtitle: 'Shell capacity 2n², filled in energy order', discipline: 'chemistry', bigIdea: 12, bigIdeaTitle: 'How Do Hidden Rules Shape Big Patterns?', icon: '🧮', accentColor: 'emerald', crossLinks: ['l2c12', 'c12'], level: 3 },
    { id: 'l3b12', title: 'How Long Does a Trait Take?', subtitle: 'Odds, survival ratios and real moth counts', discipline: 'biology', bigIdea: 12, bigIdeaTitle: 'How Do Hidden Rules Shape Big Patterns?', icon: '📈', accentColor: 'rose', crossLinks: ['l2b12', 'l3b4'], level: 3 },

    // Big Idea 13 -- Level 2 (grades 6-8)
    { id: 'l2p13', title: 'Gears and Pulleys: The Same Bargain', subtitle: 'Gear ratios, rope segments and the books', discipline: 'physics', bigIdea: 13, bigIdeaTitle: 'How Does Structure Shape Function?', icon: '🔧', accentColor: 'indigo', crossLinks: ['p13', 'l2p5'], level: 2 },
    { id: 'l2c13', title: 'How Long Is a Polymer Chain?', subtitle: 'Counting units: n = chain mass / monomer mass', discipline: 'chemistry', bigIdea: 13, bigIdeaTitle: 'How Does Structure Shape Function?', icon: '🧵', accentColor: 'emerald', crossLinks: ['c13', 'l2c2'], level: 2 },
    { id: 'l2b13', title: "The Leaf's Bargain", subtitle: 'CO₂ in and water out, through the same holes', discipline: 'biology', bigIdea: 13, bigIdeaTitle: 'How Does Structure Shape Function?', icon: '🌿', accentColor: 'rose', crossLinks: ['b13', 'l2b3'], level: 2 },

    // Big Idea 13 -- Level 3 (grades 9-12)
    { id: 'l3p13', title: 'Gear Trains: Ratios Multiply, and So Do the Losses', subtitle: 'Stages, efficiency, and where the watts go', discipline: 'physics', bigIdea: 13, bigIdeaTitle: 'How Does Structure Shape Function?', icon: '🔩', accentColor: 'indigo', crossLinks: ['l2p13', 'l3p5'], level: 3 },
    { id: 'l3c13', title: 'How Tightly Do the Chains Pack?', subtitle: 'Crystalline fraction from a measured density', discipline: 'chemistry', bigIdea: 13, bigIdeaTitle: 'How Does Structure Shape Function?', icon: '🔬', accentColor: 'emerald', crossLinks: ['l2c13', 'l2p2'], level: 3 },
    { id: 'l3b13', title: 'Why Stomata Sit Half Open', subtitle: 'A straight water line against a bending sugar curve', discipline: 'biology', bigIdea: 13, bigIdeaTitle: 'How Does Structure Shape Function?', icon: '🍃', accentColor: 'rose', crossLinks: ['l2b13', 'l2b3'], level: 3 },

    { id: 'l2p14', title: 'How Many Bits?', subtitle: 'Patterns = 2 to the power n, and bits into seconds', discipline: 'physics', bigIdea: 14, bigIdeaTitle: 'How Is Information Coded and Transmitted?', icon: '📶', accentColor: 'indigo', crossLinks: ['p14', 'l2p4'], level: 2 },
    { id: 'l2c14', title: 'Which Bond Will It Be?', subtitle: 'The electronegativity difference decides', discipline: 'chemistry', bigIdea: 14, bigIdeaTitle: 'How Is Information Coded and Transmitted?', icon: '🧪', accentColor: 'emerald', crossLinks: ['c14', 'l2c2'], level: 2 },
    { id: 'l2b14', title: 'Why Three Letters?', subtitle: '4³ = 64 codons for 21 signals, at 2 bits a base', discipline: 'biology', bigIdea: 14, bigIdeaTitle: 'How Is Information Coded and Transmitted?', icon: '🧬', accentColor: 'rose', crossLinks: ['b14', 'l2p14'], level: 2 },

    { id: 'l3p14', title: 'Turning a Wave into Numbers', subtitle: 'Sampling rate, bit depth, and the tone nobody played', discipline: 'physics', bigIdea: 14, bigIdeaTitle: 'How Is Information Coded and Transmitted?', icon: '🎚️', accentColor: 'indigo', crossLinks: ['l2p14', 'p14'], level: 3 },
    { id: 'l3c14', title: 'Polar Bonds, Nonpolar Molecule', subtitle: 'Bond dipoles add as vectors: 2 x dipole x cos(A/2)', discipline: 'chemistry', bigIdea: 14, bigIdeaTitle: 'How Is Information Coded and Transmitted?', icon: '🧭', accentColor: 'emerald', crossLinks: ['l2c14', 'c14'], level: 3 },
    { id: 'l3b14', title: 'Which Mistakes Matter?', subtitle: '138 of 576 swaps are silent; a frameshift is not', discipline: 'biology', bigIdea: 14, bigIdeaTitle: 'How Is Information Coded and Transmitted?', icon: '🩸', accentColor: 'rose', crossLinks: ['l2b14', 'b14'], level: 3 },

    { id: 'l2p15', title: 'How Long Is the Swing?', subtitle: 'The period law worked both ways: T = 2π √(L/g)', discipline: 'physics', bigIdea: 15, bigIdeaTitle: 'How Do Systems Find Balance?', icon: '⏱️', accentColor: 'indigo', crossLinks: ['p15', 'l2p12'], level: 2 },
    { id: 'l2c15', title: 'Which Way Will It Shift?', subtitle: 'Q against K predicts the direction', discipline: 'chemistry', bigIdea: 15, bigIdeaTitle: 'How Do Systems Find Balance?', icon: '⚗️', accentColor: 'emerald', crossLinks: ['c15', 'l2c5'], level: 2 },
    { id: 'l2b15', title: 'When Do the Numbers Hold Steady?', subtitle: 'Hares and lynx: when do the numbers hold steady?', discipline: 'biology', bigIdea: 15, bigIdeaTitle: 'How Do Systems Find Balance?', icon: '🐾', accentColor: 'rose', crossLinks: ['b15', 'l2p15'], level: 2 },

    { id: 'l3p15', title: 'How Big Is the Swing?', subtitle: 'The amplitude correction: T = T₀ (1 + θ²/16)', discipline: 'physics', bigIdea: 15, bigIdeaTitle: 'How Do Systems Find Balance?', icon: '📐', accentColor: 'indigo', crossLinks: ['l2p15', 'p15'], level: 3 },
    { id: 'l3c15', title: 'Powers, Not Just Ratios', subtitle: 'Balancing numbers as exponents, solved with an ICE table', discipline: 'chemistry', bigIdea: 15, bigIdeaTitle: 'How Do Systems Find Balance?', icon: '🧊', accentColor: 'emerald', crossLinks: ['l2c15', 'c15'], level: 3 },
    { id: 'l3b15', title: 'The Ceiling a Body Sets', subtitle: 'A lynx searching or handling, and why balance can be a ridge', discipline: 'biology', bigIdea: 15, bigIdeaTitle: 'How Do Systems Find Balance?', icon: '🐺', accentColor: 'rose', crossLinks: ['l2b15', 'b15'], level: 3 },

    { id: 'l2p16', title: 'How Far Off Is North?', subtitle: 'Cosine for field strength, tangent for distance', discipline: 'physics', bigIdea: 16, bigIdeaTitle: 'How Do Magnets Help Us Navigate and Build Machines?', icon: '🧭', accentColor: 'indigo', crossLinks: ['p16', 'l2p12'], level: 2 },
    { id: 'l2c16', title: 'How Hot Before It Stops?', subtitle: 'The Curie temperature: one number per material', discipline: 'chemistry', bigIdea: 16, bigIdeaTitle: 'How Do Magnets Help Us Navigate and Build Machines?', icon: '🔥', accentColor: 'emerald', crossLinks: ['c16', 'l2c1'], level: 2 },
    { id: 'l2b16', title: 'Two Cues Beat One', subtitle: 'Averaging cuts scatter by the root of the count', discipline: 'biology', bigIdea: 16, bigIdeaTitle: 'How Do Magnets Help Us Navigate and Build Machines?', icon: '🕊️', accentColor: 'rose', crossLinks: ['b16', 'l2p16'], level: 2 },
    { id: 'l3p16', title: 'Making a Field', subtitle: 'The field inside a coil: turns per metre times amps', discipline: 'physics', bigIdea: 16, bigIdeaTitle: 'How Do Magnets Help Us Navigate and Build Machines?', icon: '🔌', accentColor: 'indigo', crossLinks: ['l2p16', 'p16'], level: 3 },
    { id: 'l3c16', title: 'Why Some Magnets Stay', subtitle: 'Hysteresis: remanence, coercivity, and loop area as heat', discipline: 'chemistry', bigIdea: 16, bigIdeaTitle: 'How Do Magnets Help Us Navigate and Build Machines?', icon: '🧲', accentColor: 'emerald', crossLinks: ['l2c16', 'c16'], level: 3 },
    { id: 'l3b16', title: 'The Compass That Cannot Say North', subtitle: 'Magnetite, cryptochrome, and a sense that reads a tilt', discipline: 'biology', bigIdea: 16, bigIdeaTitle: 'How Do Magnets Help Us Navigate and Build Machines?', icon: '🧭', accentColor: 'rose', crossLinks: ['l2b16', 'l2c16'], level: 3 },
    { id: 'l2p17', title: 'How Much Can It Carry?', subtitle: 'Stress is force divided by area', discipline: 'physics', bigIdea: 17, bigIdeaTitle: 'How Do Structures Stay Standing?', icon: '🏗️', accentColor: 'indigo', crossLinks: ['p17', 'l2p5'], level: 2 },
    { id: 'l2c17', title: 'How Much Steel Does It Need?', subtitle: 'Concrete squeezed, steel stretched, and the numbers', discipline: 'chemistry', bigIdea: 17, bigIdeaTitle: 'How Do Structures Stay Standing?', icon: '🧱', accentColor: 'emerald', crossLinks: ['c17', 'l2p17'], level: 2 },
    { id: 'l2b17', title: 'Why Bones Are Hollow', subtitle: 'The same material, standing further out', discipline: 'biology', bigIdea: 17, bigIdeaTitle: 'How Do Structures Stay Standing?', icon: '🦴', accentColor: 'rose', crossLinks: ['b17', 'l2p17'], level: 2 },
    { id: 'l2p18', title: 'How Much Water Goes Past?', subtitle: 'Discharge is width times depth times speed', discipline: 'physics', bigIdea: 18, bigIdeaTitle: 'How Do Rivers Shape the Land?', icon: '🌊', accentColor: 'indigo', crossLinks: ['p18', 'l2p11'], level: 2 },
    { id: 'l2c18', title: 'How Much Rock Leaves?', subtitle: 'Concentration times discharge, in tonnes a day', discipline: 'chemistry', bigIdea: 18, bigIdeaTitle: 'How Do Rivers Shape the Land?', icon: '💧', accentColor: 'emerald', crossLinks: ['c18', 'l2p18'], level: 2 },
    { id: 'l2b18', title: 'Enough Oxygen to Breathe?', subtitle: 'What the water holds against what a trout needs', discipline: 'biology', bigIdea: 18, bigIdeaTitle: 'How Do Rivers Shape the Land?', icon: '🐟', accentColor: 'rose', crossLinks: ['b18', 'l2p18'], level: 2 },
    { id: 'l2p19', title: 'Will the Rain Soak In?', subtitle: 'Runoff is the gap between two speeds', discipline: 'physics', bigIdea: 19, bigIdeaTitle: 'How Does Soil Support Life?', icon: '🪨', accentColor: 'indigo', crossLinks: ['p19', 'l2p18'], level: 2 },
    { id: 'l2c19', title: 'How Much Fertiliser Is Wasted?', subtitle: 'Why the surplus is arithmetic, not carelessness', discipline: 'chemistry', bigIdea: 19, bigIdeaTitle: 'How Does Soil Support Life?', icon: '🌱', accentColor: 'emerald', crossLinks: ['c19', 'l2p19'], level: 2 },
    { id: 'l2b19', title: 'How Much Dead Leaf Piles Up?', subtitle: 'A store settles where its losses match its arrivals', discipline: 'biology', bigIdea: 19, bigIdeaTitle: 'How Does Soil Support Life?', icon: '🪱', accentColor: 'rose', crossLinks: ['b19', 'l2c19'], level: 2 },
    { id: 'l2p20', title: 'How Strong Is That Lens?', subtitle: 'Dioptres, and why powers add', discipline: 'physics', bigIdea: 20, bigIdeaTitle: 'How Do Lenses Change What We See?', icon: '🔍', accentColor: 'indigo', crossLinks: ['p20', 'b20'], level: 2 },
    { id: 'l2c20', title: 'Thinner, But Heavier?', subtitle: 'Index comes from electrons, and electrons have mass', discipline: 'chemistry', bigIdea: 20, bigIdeaTitle: 'How Do Lenses Change What We See?', icon: '🧪', accentColor: 'emerald', crossLinks: ['c20', 'l2p20'], level: 2 },
    { id: 'l2b20', title: 'When Will You Need Reading Glasses?', subtitle: 'A fixed requirement against a falling supply', discipline: 'biology', bigIdea: 20, bigIdeaTitle: 'How Do Lenses Change What We See?', icon: '👁️', accentColor: 'rose', crossLinks: ['b20', 'l2p20'], level: 2 },
    { id: 'l2p21', title: 'When Is the Next High Tide?', subtitle: 'Twelve hours twenty-five, and fifty minutes later each day', discipline: 'physics', bigIdea: 21, bigIdeaTitle: 'How Do Cycles Keep Systems Alive?', icon: '🌙', accentColor: 'indigo', crossLinks: ['p21', 'l2p20'], level: 2 },
    { id: 'l2c21', title: 'How Long Does a Carbon Atom Stay?', subtitle: 'Reservoir over flux, and what it does not mean', discipline: 'chemistry', bigIdea: 21, bigIdeaTitle: 'How Do Cycles Keep Systems Alive?', icon: '♻️', accentColor: 'emerald', crossLinks: ['c21', 'l2b19'], level: 2 },
    { id: 'l2b21', title: 'How Much Head Start?', subtitle: 'A cell\'s tiny energy store, and the head start it buys', discipline: 'biology', bigIdea: 21, bigIdeaTitle: 'How Do Cycles Keep Systems Alive?', icon: '🫁', accentColor: 'rose', crossLinks: ['b21', 'l2c21'], level: 2 },
    { id: 'l3p20', title: 'Why a Lens Is Fat in the Middle', subtitle: 'A delay cut in glass, and where (n - 1) comes from', discipline: 'physics', bigIdea: 20, bigIdeaTitle: 'How Do Lenses Change What We See?', icon: '🔍', accentColor: 'indigo', crossLinks: ['l2p20', 'l2c20'], level: 3 },
    { id: 'l3c20', title: 'The Price of Thin', subtitle: 'An electron on a spring, and why a thin lens shows colour', discipline: 'chemistry', bigIdea: 20, bigIdeaTitle: 'How Do Lenses Change What We See?', icon: '🧪', accentColor: 'emerald', crossLinks: ['l2c20', 'l3p20'], level: 3 },
    { id: 'l3b20', title: 'Why It Feels Sudden', subtitle: 'A steady decline, seen through a reciprocal', discipline: 'biology', bigIdea: 20, bigIdeaTitle: 'How Do Lenses Change What We See?', icon: '👁️', accentColor: 'rose', crossLinks: ['l2b20', 'l3b19'], level: 3 },
    { id: 'l3p21', title: 'Why the Sun Raises a Smaller Tide', subtitle: 'A difference in a pull loses one power of distance', discipline: 'physics', bigIdea: 21, bigIdeaTitle: 'How Do Cycles Keep Systems Alive?', icon: '🌑', accentColor: 'indigo', crossLinks: ['l2p21', 'l3p20'], level: 3 },
    { id: 'l3c21', title: 'Why the Excess Outlasts the Atom', subtitle: 'Absorbing spends a carbonate ion, so the sink wears out', discipline: 'chemistry', bigIdea: 21, bigIdeaTitle: 'How Do Cycles Keep Systems Alive?', icon: '🌊', accentColor: 'emerald', crossLinks: ['l2c21', 'l3p21'], level: 3 },
    { id: 'l3b21', title: 'A Small Store Is a Fast Sensor', subtitle: 'A cell\'s tiny ATP store, and why thinness sharpens a signal', discipline: 'biology', bigIdea: 21, bigIdeaTitle: 'How Do Cycles Keep Systems Alive?', icon: '⚡', accentColor: 'rose', crossLinks: ['l2b21', 'l3c21'], level: 3 },
    { id: 'l2p22', title: 'How Far Away Was the Quake?', subtitle: 'Two waves, one start, and a gap that measures distance', discipline: 'physics', bigIdea: 22, bigIdeaTitle: 'How Do Waves Help Us See the Invisible?', icon: '📳', accentColor: 'indigo', crossLinks: ['p22', 'l2p21'], level: 2 },
    { id: 'l2c22', title: 'Which Element Is It?', subtitle: 'A line is an energy gap: 1240 over the wavelength', discipline: 'chemistry', bigIdea: 22, bigIdeaTitle: 'How Do Waves Help Us See the Invisible?', icon: '🌈', accentColor: 'emerald', crossLinks: ['c22', 'l2p22'], level: 2 },
    { id: 'l2b22', title: 'How Deep and How Fine?', subtitle: 'Scan depth and detail, from one pulse of sound', discipline: 'biology', bigIdea: 22, bigIdeaTitle: 'How Do Waves Help Us See the Invisible?', icon: '🩺', accentColor: 'rose', crossLinks: ['b22', 'l2c22'], level: 2 },
    { id: 'l3p22', title: 'What the Missing Waves Proved', subtitle: 'Rays curve, and the absence of a wave found the core', discipline: 'physics', bigIdea: 22, bigIdeaTitle: 'How Do Waves Help Us See the Invisible?', icon: '🌍', accentColor: 'indigo', crossLinks: ['l2p22', 'l3p21'], level: 3 },
    { id: 'l3c22', title: 'Where the Lines Come From', subtitle: 'A ladder of rungs going as 1 over n squared', discipline: 'chemistry', bigIdea: 22, bigIdeaTitle: 'How Do Waves Help Us See the Invisible?', icon: '📐', accentColor: 'emerald', crossLinks: ['l2c22', 'l3p22'], level: 3 },
    { id: 'l3b22', title: 'Why There Is an Echo at All', subtitle: 'Why soft tissue echoes a scan at all', discipline: 'biology', bigIdea: 22, bigIdeaTitle: 'How Do Waves Help Us See the Invisible?', icon: '🔊', accentColor: 'rose', crossLinks: ['l2b22', 'l3b21'], level: 3 },
    { id: 'l2p23', title: 'How Many Bends Before It Snaps?', subtitle: 'Invisible damage that adds up, and the cube that rules it', discipline: 'physics', bigIdea: 23, bigIdeaTitle: 'How Do Materials Break and Recover?', icon: '🪓', accentColor: 'indigo', crossLinks: ['p23', 'l2p17'], level: 2 },
    { id: 'l2c23', title: 'How Long Will the Zinc Last?', subtitle: 'Protection is a supply, spent on purpose', discipline: 'chemistry', bigIdea: 23, bigIdeaTitle: 'How Do Materials Break and Recover?', icon: '🧪', accentColor: 'emerald', crossLinks: ['c23', 'l2p23'], level: 2 },
    { id: 'l2b23', title: 'Round or a Line?', subtitle: 'Closing a wound: round or long, and the inradius behind both', discipline: 'biology', bigIdea: 23, bigIdeaTitle: 'How Do Materials Break and Recover?', icon: '🩹', accentColor: 'rose', crossLinks: ['b23', 'l2c23'], level: 2 },
    { id: 'l3p23', title: 'Why a Scratch Does Not Break a Girder', subtitle: 'A crack must pay for its own new surface', discipline: 'physics', bigIdea: 23, bigIdeaTitle: 'How Do Materials Break and Recover?', icon: '🔬', accentColor: 'indigo', crossLinks: ['l2p23', 'l3p17'], level: 3 },
    { id: 'l3c23', title: 'Why a Scratch in the Zinc Does Not Matter', subtitle: 'A 0.32 V cell, and the steel is the wrong electrode', discipline: 'chemistry', bigIdea: 23, bigIdeaTitle: 'How Do Materials Break and Recover?', icon: '⚡', accentColor: 'emerald', crossLinks: ['l2c23', 'l3p23'], level: 3 },
    { id: 'l2p24', title: 'Which Pipe Should the City Replace?', subtitle: 'A network is capped by lines, not by pipes', discipline: 'physics', bigIdea: 24, bigIdeaTitle: 'How Do Networks Deliver What Matters?', icon: '🚰', accentColor: 'indigo', crossLinks: ['p24', 'l2p7'], level: 2 },
    { id: 'l2c24', title: 'Why a Bigger Flame Is Not a Safer Flame', subtitle: 'Two routes divide one stream, so only the ratio counts', discipline: 'chemistry', bigIdea: 24, bigIdeaTitle: 'How Do Networks Deliver What Matters?', icon: '🔥', accentColor: 'emerald', crossLinks: ['c24', 'l2p24'], level: 2 },
    { id: 'l2b24', title: 'Where the Tree Gets Stuck', subtitle: 'A chain delivers only as much as its smallest step', discipline: 'biology', bigIdea: 24, bigIdeaTitle: 'How Do Networks Deliver What Matters?', icon: '🌳', accentColor: 'rose', crossLinks: ['b24', 'l2c24'], level: 2 },
    { id: 'l3p24', title: 'Why the Smallest Line Is Always Reachable', subtitle: 'The bottleneck is a boundary, and being stuck proves it', discipline: 'physics', bigIdea: 24, bigIdeaTitle: 'How Do Networks Deliver What Matters?', icon: '✂️', accentColor: 'indigo', crossLinks: ['l2p24', 'l3p11'], level: 3 },
    { id: 'l3c24', title: 'The Product That Forms First', subtitle: 'Two products from one reaction: speed decides, the gap keeps', discipline: 'chemistry', bigIdea: 24, bigIdeaTitle: 'How Do Networks Deliver What Matters?', icon: '⚗️', accentColor: 'emerald', crossLinks: ['l2c24', 'l3p24'], level: 3 },
    { id: 'l3b24', title: 'What Shape Is Worth Building', subtitle: 'Two costs settle a xylem radius, and the cubes add', discipline: 'biology', bigIdea: 24, bigIdeaTitle: 'How Do Networks Deliver What Matters?', icon: '🌿', accentColor: 'rose', crossLinks: ['l2b24', 'l3c24'], level: 3 },
    { id: 'l2p25', title: 'How Far Ahead Can Anyone Predict?', subtitle: 'An error that doubles eats a head start in a fixed number of steps', discipline: 'physics', bigIdea: 25, bigIdeaTitle: 'How Can Tiny Changes Cause Big Effects?', icon: '🌪️', accentColor: 'indigo', crossLinks: ['p25', 'l2p24'], level: 2 },
    { id: 'l2c25', title: 'One Atom, a Hundred Thousand Molecules', subtitle: 'The carrier is handed back, so the chain length is a reciprocal', discipline: 'chemistry', bigIdea: 25, bigIdeaTitle: 'How Can Tiny Changes Cause Big Effects?', icon: '🔄', accentColor: 'emerald', crossLinks: ['c25', 'l2p25'], level: 2 },
    { id: 'l2b25', title: 'Where the Mutation Lands', subtitle: 'Position in the network, not size of the change', discipline: 'biology', bigIdea: 25, bigIdeaTitle: 'How Can Tiny Changes Cause Big Effects?', icon: '🧬', accentColor: 'rose', crossLinks: ['b25', 'l2c25'], level: 2 },
    { id: 'l3p25', title: 'Where the Doubling Comes From', subtitle: 'An error is multiplied by the slope of the rule it meets', discipline: 'physics', bigIdea: 25, bigIdeaTitle: 'How Can Tiny Changes Cause Big Effects?', icon: '📈', accentColor: 'indigo', crossLinks: ['l2p25', 'l3p9'], level: 3 },
    { id: 'l3c25', title: 'When a Chain Hands Back Two', subtitle: 'A dividing line at exactly one, and a reciprocal into it', discipline: 'chemistry', bigIdea: 25, bigIdeaTitle: 'How Can Tiny Changes Cause Big Effects?', icon: '💥', accentColor: 'emerald', crossLinks: ['l2c25', 'l3p25'], level: 3 },
    { id: 'l3b25', title: 'Why Most Mutations Do Nothing', subtitle: 'A spare switch, and a dividing line at exactly one', discipline: 'biology', bigIdea: 25, bigIdeaTitle: 'How Can Tiny Changes Cause Big Effects?', icon: '🛡️', accentColor: 'rose', crossLinks: ['l2b25', 'l3c25'], level: 3 },
    { id: 'l2p26', title: 'How Close Are the Lines?', subtitle: 'The wind is in the spacing, not in the numbers', discipline: 'physics', bigIdea: 26, bigIdeaTitle: 'How Do We Predict Weather?', icon: '🌬️', accentColor: 'indigo', crossLinks: ['p26', 'l2p25'], level: 2 },
    { id: 'l2c26', title: 'Will It Storm Today?', subtitle: 'One comparison decides it, and the ground temperature cancels', discipline: 'chemistry', bigIdea: 26, bigIdeaTitle: 'How Do We Predict Weather?', icon: '⛈️', accentColor: 'emerald', crossLinks: ['c26', 'l3c8'], level: 2 },
    { id: 'l2b26', title: 'The Cricket Thermometer', subtitle: 'A real instrument, and the range where it stops working', discipline: 'biology', bigIdea: 26, bigIdeaTitle: 'How Do We Predict Weather?', icon: '🦗', accentColor: 'rose', crossLinks: ['b26', 'l2c26'], level: 2 },
    { id: 'l3p26', title: 'Why the Wind Blows Along the Lines', subtitle: 'A balance of two effects, one of them sideways', discipline: 'physics', bigIdea: 26, bigIdeaTitle: 'How Do We Predict Weather?', icon: '🧭', accentColor: 'indigo', crossLinks: ['l2p26', 'l2c26'], level: 3 },
    { id: 'l3c26', title: 'The Day That Is Both', subtitle: 'Two thresholds, and the day a rising bubble sits between them', discipline: 'chemistry', bigIdea: 26, bigIdeaTitle: 'How Do We Predict Weather?', icon: '🌩️', accentColor: 'emerald', crossLinks: ['l2c26', 'l3c1'], level: 3 },
    { id: 'l3b26', title: 'The Forecast a Plant Can Make', subtitle: 'Predict what adds the weather up, not the weather', discipline: 'biology', bigIdea: 26, bigIdeaTitle: 'How Do We Predict Weather?', icon: '🌱', accentColor: 'rose', crossLinks: ['l2b26', 'l2p25'], level: 3 },
    { id: 'l2p27', title: 'How Long Does Food Take?', subtitle: 'Two speeds in one tube, and the gap tells you the job', discipline: 'physics', bigIdea: 27, bigIdeaTitle: 'How Does Food Become Usable Energy?', icon: '🍎', accentColor: 'indigo', crossLinks: ['p27', 'l2p4'], level: 2 },
    { id: 'l2c27', title: 'How Many Cutters?', subtitle: 'One molecule could not do it in a hundred ages of the universe', discipline: 'chemistry', bigIdea: 27, bigIdeaTitle: 'How Does Food Become Usable Energy?', icon: '✂️', accentColor: 'emerald', crossLinks: ['c27', 'l2c25'], level: 2 },
    { id: 'l2b27', title: 'Why the Tube Is So Long', subtitle: 'The job needs 69.5 cm, and you have 600', discipline: 'biology', bigIdea: 27, bigIdeaTitle: 'How Does Food Become Usable Energy?', icon: '📏', accentColor: 'rose', crossLinks: ['l2p27', 'l2c27'], level: 2 },
    { id: 'l3p27', title: 'Why You Can Drink Upside Down', subtitle: 'A ring that seals behind it, so up stops mattering', discipline: 'physics', bigIdea: 27, bigIdeaTitle: 'How Does Food Become Usable Energy?', icon: '🤸', accentColor: 'indigo', crossLinks: ['l2p27', 'l2c27'], level: 3 },
    { id: 'l3c27', title: 'Where the Bond Count Comes From', subtitle: 'Every join is a water that left, and 3% face sideways', discipline: 'chemistry', bigIdea: 27, bigIdeaTitle: 'How Does Food Become Usable Energy?', icon: '🔗', accentColor: 'emerald', crossLinks: ['l2c27', 'l3c2'], level: 3 },
    { id: 'l3b27', title: 'The Enzyme That Cannot Leave', subtitle: 'A pocket bolted to the wall, beside the way in', discipline: 'biology', bigIdea: 27, bigIdeaTitle: 'How Does Food Become Usable Energy?', icon: '🧫', accentColor: 'rose', crossLinks: ['l3c27', 'l3p27'], level: 3 },
    { id: 'l2p28', title: 'Two Ways to Pump More', subtitle: 'How much blood a heart moves: rate times volume a beat', discipline: 'physics', bigIdea: 28, bigIdeaTitle: 'How Do Body Systems Work Together?', icon: '🫀', accentColor: 'indigo', crossLinks: ['p28', 'l2p24'], level: 2 },
    { id: 'l3p28', title: 'The Beat That Cannot Fill', subtitle: 'A heart cycle has two parts, and only one can be hurried', discipline: 'physics', bigIdea: 28, bigIdeaTitle: 'How Do Body Systems Work Together?', icon: '🫀', accentColor: 'indigo', crossLinks: ['l2p28', 'l3p11'], level: 3 },
    { id: 'l3c28', title: 'The Store That Takes No Water', subtitle: 'Osmotic pull counts particles and ignores mass', discipline: 'chemistry', bigIdea: 28, bigIdeaTitle: 'How Do Body Systems Work Together?', icon: '🧪', accentColor: 'emerald', crossLinks: ['l2c28', 'l3c27'], level: 3 },
    { id: 'l3b28', title: 'What a Litre Lets Go', subtitle: 'The oxygen dissociation curve, and why a working muscle gets more', discipline: 'biology', bigIdea: 28, bigIdeaTitle: 'How Do Body Systems Work Together?', icon: '🩸', accentColor: 'rose', crossLinks: ['l2b28', 'l2p28'], level: 3 },
    { id: 'l2c28', title: 'No Room in the Blood', subtitle: 'Less than a teaspoon, against a 15 gram slice', discipline: 'chemistry', bigIdea: 28, bigIdeaTitle: 'How Do Body Systems Work Together?', icon: '🩸', accentColor: 'emerald', crossLinks: ['c28', 'l2c27'], level: 2 },
    { id: 'l2b28', title: 'The Factor With No Room', subtitle: 'Oxygen a working muscle gets: flow times what it takes', discipline: 'biology', bigIdea: 28, bigIdeaTitle: 'How Do Body Systems Work Together?', icon: '🫁', accentColor: 'rose', crossLinks: ['l2p28', 'l2c28'], level: 2 },
    // Big Idea 29 -- Level 2 (grades 6-8)
    { id: 'l2p29', title: 'What a Monitor Really Tells You', subtitle: 'A contact is a dose of shared air, in ppm', discipline: 'physics', bigIdea: 29, bigIdeaTitle: 'How Do Diseases Spread and Stop?', icon: '🪟', accentColor: 'indigo', crossLinks: ['p29', 'l2c29'], level: 2 },
    { id: 'l2c29', title: 'Why More Soap Does Not Help', subtitle: 'Count the molecules, then count the job', discipline: 'chemistry', bigIdea: 29, bigIdeaTitle: 'How Do Diseases Spread and Stop?', icon: '🧴', accentColor: 'emerald', crossLinks: ['c29', 'l2p29'], level: 2 },
    { id: 'l2b29', title: 'The Days Before You Know', subtitle: 'R₀ times the share that spreads before symptoms', discipline: 'biology', bigIdea: 29, bigIdeaTitle: 'How Do Diseases Spread and Stop?', icon: '⏱️', accentColor: 'rose', crossLinks: ['b29', 'l2b11'], level: 2 },
    // Big Idea 29 -- Level 3 (grades 9-12)
    { id: 'l3p29', title: 'How Far the Jet Still Matters', subtitle: 'A breath is a widening cone, so its share falls as 1/d²', discipline: 'physics', bigIdea: 29, bigIdeaTitle: 'How Do Diseases Spread and Stop?', icon: '💨', accentColor: 'indigo', crossLinks: ['l2p29', 'l2p12'], level: 3 },
    { id: 'l3c29', title: 'The Twenty Seconds', subtitle: 'First order in germs, so a share goes every second', discipline: 'chemistry', bigIdea: 29, bigIdeaTitle: 'How Do Diseases Spread and Stop?', icon: '⏲️', accentColor: 'emerald', crossLinks: ['l2c29', 'l3p29'], level: 3 },
    { id: 'l3b29', title: 'The Curve Behind the Share', subtitle: 'Viral load, a threshold, and the share as an area', discipline: 'biology', bigIdea: 29, bigIdeaTitle: 'How Do Diseases Spread and Stop?', icon: '📈', accentColor: 'rose', crossLinks: ['l2b29', 'l3b11'], level: 3 },
    // Big Idea 30 -- Level 2 (grades 6-8)
    { id: 'l2p30', title: 'What Arrives Is Not What You Swallowed', subtitle: 'Dose times the gut share times the liver share', discipline: 'physics', bigIdea: 30, bigIdeaTitle: 'How Do Medicines Reach the Right Place?', icon: '💊', accentColor: 'indigo', crossLinks: ['p30', 'l2c30'], level: 2 },
    { id: 'l2c30', title: 'A Coating That Knows Where It Is', subtitle: 'A pH switch, because the body keeps bad time', discipline: 'chemistry', bigIdea: 30, bigIdeaTitle: 'How Do Medicines Reach the Right Place?', icon: '🧪', accentColor: 'emerald', crossLinks: ['c30', 'l2p30'], level: 2 },
    { id: 'l2b30', title: 'The Wrong Lock Fits Too', subtitle: 'Selectivity, and the route that multiplies it', discipline: 'biology', bigIdea: 30, bigIdeaTitle: 'How Do Medicines Reach the Right Place?', icon: '🔑', accentColor: 'rose', crossLinks: ['b30', 'l2b11'], level: 2 },
    { id: 'l3p30', title: 'The Volume That Cannot Exist', subtitle: 'Dose over blood level, and why it beats the patient', discipline: 'physics', bigIdea: 30, bigIdeaTitle: 'How Do Medicines Reach the Right Place?', icon: '💊', accentColor: 'indigo', crossLinks: ['l2p30', 'l3c30'], level: 3 },
    { id: 'l3c30', title: 'Greasy Going In, Watery Coming Out', subtitle: 'One number sets both of L2P30 shares', discipline: 'chemistry', bigIdea: 30, bigIdeaTitle: 'How Do Medicines Reach the Right Place?', icon: '🧪', accentColor: 'emerald', crossLinks: ['l2c30', 'l3p30'], level: 3 },
    { id: 'l3b30', title: 'How Many Locks Must Turn', subtitle: 'Occupancy is a share of time, and it saturates', discipline: 'biology', bigIdea: 30, bigIdeaTitle: 'How Do Medicines Reach the Right Place?', icon: '🔑', accentColor: 'rose', crossLinks: ['l2b30', 'l3c30'], level: 3 },
    { id: 'l2p31', title: 'The Tower Does Two Jobs', subtitle: 'Height buys pressure, volume buys time', discipline: 'physics', bigIdea: 31, bigIdeaTitle: 'How Do Cities Move Water and Waste?', icon: '🚰', accentColor: 'indigo', crossLinks: ['p31', 'l2c31'], level: 2 },
    { id: 'l2c31', title: 'The Problem Is Not the Dirt', subtitle: 'Used water is full of food, and eating costs oxygen', discipline: 'chemistry', bigIdea: 31, bigIdeaTitle: 'How Do Cities Move Water and Waste?', icon: '💧', accentColor: 'emerald', crossLinks: ['c31', 'l2p31'], level: 2 },
    { id: 'l2b31', title: 'How Many Germs Does It Take', subtitle: 'The infectious dose, and why the limit is zero', discipline: 'biology', bigIdea: 31, bigIdeaTitle: 'How Do Cities Move Water and Waste?', icon: '🦠', accentColor: 'rose', crossLinks: ['b31', 'l2c31'], level: 2 },
    { id: 'l3p31', title: 'A Sewer Cannot Climb', subtitle: 'An open channel spends depth and never earns it back', discipline: 'physics', bigIdea: 31, bigIdeaTitle: 'How Do Cities Move Water and Waste?', icon: '🚰', accentColor: 'indigo', crossLinks: ['l2p31', 'l3c31'], level: 3 },
    { id: 'l3c31', title: 'When the Oxygen Runs Out', subtitle: 'A sewer falls past an empty rung to sulfate', discipline: 'chemistry', bigIdea: 31, bigIdeaTitle: 'How Do Cities Move Water and Waste?', icon: '💧', accentColor: 'emerald', crossLinks: ['l2c31', 'l3p31'], level: 3 },
    { id: 'l3b31', title: 'The Life Is on the Wall', subtitle: 'A biofilm, and the tenth of a millimetre oxygen reaches', discipline: 'biology', bigIdea: 31, bigIdeaTitle: 'How Do Cities Move Water and Waste?', icon: '🦠', accentColor: 'rose', crossLinks: ['l2b31', 'l3c31'], level: 3 },
    { id: 'l2p32', title: 'Nothing Wins the Contest', subtitle: 'Drag equals weight, and the balance speed goes as the square', discipline: 'physics', bigIdea: 32, bigIdeaTitle: 'How Does Air Quality Affect Breathing?', icon: '🌫️', accentColor: 'indigo', crossLinks: ['p32', 'l2c32'], level: 2 },
    { id: 'l2c32', title: 'The Peak Is Not Where the Smoke Is', subtitle: 'Ozone assembled hours downwind of the traffic', discipline: 'chemistry', bigIdea: 32, bigIdeaTitle: 'How Does Air Quality Affect Breathing?', icon: '🌫️', accentColor: 'emerald', crossLinks: ['c32', 'l2p32'], level: 2 },
    { id: 'l2b32', title: 'The Escalator That Stops', subtitle: 'Cilia clear anything above the alveoli within a day', discipline: 'biology', bigIdea: 32, bigIdeaTitle: 'How Does Air Quality Affect Breathing?', icon: '🫁', accentColor: 'rose', crossLinks: ['b32', 'l2c32'], level: 2 },
    { id: 'l3p32', title: 'The Hardest Size to Catch', subtitle: 'An air filter is not a sieve, and 0.3 micrometres is its gap', discipline: 'physics', bigIdea: 32, bigIdeaTitle: 'How Does Air Quality Affect Breathing?', icon: '🌫️', accentColor: 'indigo', crossLinks: ['l2p32', 'l3c32'], level: 3 },
    { id: 'l3c32', title: 'The Cycle That Makes Nothing', subtitle: 'Three reactions that cancel, and the radical that opens them', discipline: 'chemistry', bigIdea: 32, bigIdeaTitle: 'How Does Air Quality Affect Breathing?', icon: '🌫️', accentColor: 'emerald', crossLinks: ['l2c32', 'l3p32'], level: 3 },
    { id: 'l3b32', title: 'The Damage Is the Repair', subtitle: 'No enzyme for rock, so the particle is never consumed', discipline: 'biology', bigIdea: 32, bigIdeaTitle: 'How Does Air Quality Affect Breathing?', icon: '🫁', accentColor: 'rose', crossLinks: ['l2b32', 'l3c32'], level: 3 },
    { id: 'l3p33', title: 'Where the Rest Goes', subtitle: 'Three fractions, and the soil gets thirteen times what the next level up gets', discipline: 'physics', bigIdea: 33, bigIdeaTitle: 'How Do Ecosystems Support Human Life?', icon: '🌾', accentColor: 'indigo', crossLinks: ['l2p33', 'l3c33'], level: 3 },
    { id: 'l3c33', title: 'The Element That Runs Out First', subtitle: 'A decomposer needs nitrogen too, so the break-even is 25 parts carbon to 1', discipline: 'chemistry', bigIdea: 33, bigIdeaTitle: 'How Do Ecosystems Support Human Life?', icon: '🍂', accentColor: 'emerald', crossLinks: ['l2c33', 'l3p33'], level: 3 },
    { id: 'l3b33', title: 'Different Beats Many', subtitle: 'The steadiness has a ceiling, and it is one over how alike they are', discipline: 'biology', bigIdea: 33, bigIdeaTitle: 'How Do Ecosystems Support Human Life?', icon: '🐝', accentColor: 'rose', crossLinks: ['l2b33', 'l3c33'], level: 3 },
    { id: 'l2p34', title: 'Water in Millimetres', subtitle: 'A depth is litres per square metre, and efficiency buys land', discipline: 'physics', bigIdea: 34, bigIdeaTitle: 'How Do Farms Feed a Growing World?', icon: '💧', accentColor: 'indigo', crossLinks: ['p34', 'l2c34'], level: 2 },
    { id: 'l2c34', title: 'The Salt Left Behind', subtitle: 'Water leaves as vapour and the salt cannot follow it', discipline: 'chemistry', bigIdea: 34, bigIdeaTitle: 'How Do Farms Feed a Growing World?', icon: '🧂', accentColor: 'emerald', crossLinks: ['c34', 'l2p34'], level: 2 },
    { id: 'l2b34', title: 'When Not to Spray', subtitle: 'The break-even infestation, and why the spray you skip matters', discipline: 'biology', bigIdea: 34, bigIdeaTitle: 'How Do Farms Feed a Growing World?', icon: '🐞', accentColor: 'rose', crossLinks: ['b34', 'l2c34'], level: 2 },
    { id: 'l3p34', title: "A Field's Water From the Sun", subtitle: 'The 450 mm came out of the sky, not out of the crop', discipline: 'physics', bigIdea: 34, bigIdeaTitle: 'How Do Farms Feed a Growing World?', icon: '☀️', accentColor: 'indigo', crossLinks: ['l2p34', 'l3c34'], level: 3 },
    { id: 'l3c34', title: 'A Valley of Farms on One River', subtitle: 'Nothing destroys salt, so the valley has a ceiling no farm can beat', discipline: 'chemistry', bigIdea: 34, bigIdeaTitle: 'How Do Farms Feed a Growing World?', icon: '🌊', accentColor: 'emerald', crossLinks: ['l2c34', 'l3p34'], level: 3 },
    { id: 'l3b34', title: 'Aphids and What Eats Them', subtitle: 'A spray resets two clocks, and one of them runs seven times faster', discipline: 'biology', bigIdea: 34, bigIdeaTitle: 'How Do Farms Feed a Growing World?', icon: '🐞', accentColor: 'rose', crossLinks: ['l2b34', 'l3c34'], level: 3 },
    { id: 'l2p35', title: 'Pure Enough to Sell', subtitle: 'Recovery and purity pull against each other, so purity is bought', discipline: 'physics', bigIdea: 35, bigIdeaTitle: 'How Can We Turn Waste Into Resources?', icon: '♻️', accentColor: 'indigo', crossLinks: ['p35', 'l2c35'], level: 2 },
    { id: 'l2c35', title: 'The Separation Already Paid For', subtitle: 'A can is already metal, so recycling skips the reaction', discipline: 'chemistry', bigIdea: 35, bigIdeaTitle: 'How Can We Turn Waste Into Resources?', icon: '🥫', accentColor: 'emerald', crossLinks: ['c35', 'l2p35'], level: 2 },
    { id: 'l2b35', title: 'Why a Small Heap Stays Cold', subtitle: 'Heat made in the volume, lost at the surface, and air worth sixteen', discipline: 'biology', bigIdea: 35, bigIdeaTitle: 'How Can We Turn Waste Into Resources?', icon: '🍂', accentColor: 'rose', crossLinks: ['b35', 'l2c35'], level: 2 },
    { id: 'l3p35', title: 'What the Sorter Cannot See', subtitle: 'One divider read twice, so the overlap decides what is possible', discipline: 'physics', bigIdea: 35, bigIdeaTitle: 'How Can We Turn Waste Into Resources?', icon: '♻️', accentColor: 'indigo', crossLinks: ['l2p35', 'l3c35'], level: 3 },
    { id: 'l3c35', title: 'The Iron That Will Not Leave', subtitle: 'Melting changes the state and nothing else, so impurities only add up', discipline: 'chemistry', bigIdea: 35, bigIdeaTitle: 'How Can We Turn Waste Into Resources?', icon: '🔥', accentColor: 'emerald', crossLinks: ['l2c35', 'l3p35'], level: 3 },
    { id: 'l3b35', title: 'A Heap That Cooks Its Workers', subtitle: 'The heat is made by the things the heat kills, so it settles at 70 C', discipline: 'biology', bigIdea: 35, bigIdeaTitle: 'How Can We Turn Waste Into Resources?', icon: '🌿', accentColor: 'rose', crossLinks: ['l2b35', 'l3c35'], level: 3 },
    { id: 'l3b23', title: 'Why the Edge Does the Work', subtitle: 'One rule for every shape: the largest circle that fits', discipline: 'biology', bigIdea: 23, bigIdeaTitle: 'How Do Materials Break and Recover?', icon: '⭕', accentColor: 'rose', crossLinks: ['l2b23', 'l3c23'], level: 3 },
    { id: 'l3p19', title: 'Why the Ground Stops Drinking', subtitle: 'Dry soil pulls, but the pull has further to reach', discipline: 'physics', bigIdea: 19, bigIdeaTitle: 'How Does Soil Support Life?', icon: '🪨', accentColor: 'indigo', crossLinks: ['l2p19', 'p19'], level: 3 },
    { id: 'l3c19', title: 'Why Nitrate Is the One That Leaves', subtitle: 'Soil grips positive ions and repels nitrate', discipline: 'chemistry', bigIdea: 19, bigIdeaTitle: 'How Does Soil Support Life?', icon: '🌱', accentColor: 'emerald', crossLinks: ['l2c19', 'l3p19'], level: 3 },
    { id: 'l3b19', title: 'Water and Air Share the Spaces', subtitle: 'Two limits, one pore space, and a peak', discipline: 'biology', bigIdea: 19, bigIdeaTitle: 'How Does Soil Support Life?', icon: '🪱', accentColor: 'rose', crossLinks: ['l2b19', 'l3b18'], level: 3 },
    { id: 'l3p18', title: 'Why the Outside of the Bend?', subtitle: 'A four-centimetre tilt, and the corkscrew it drives', discipline: 'physics', bigIdea: 18, bigIdeaTitle: 'How Do Rivers Shape the Land?', icon: '🌊', accentColor: 'indigo', crossLinks: ['l2p18', 'p18'], level: 3 },
    { id: 'l3c18', title: 'Why Flood Water Is Not Diluted', subtitle: 'More surface against less time, and what b reveals', discipline: 'chemistry', bigIdea: 18, bigIdeaTitle: 'How Do Rivers Shape the Land?', icon: '💧', accentColor: 'emerald', crossLinks: ['l2c18', 'l3p18'], level: 3 },
    { id: 'l3b18', title: 'Both Ends of the Squeeze', subtitle: 'Supply falls, demand climbs faster', discipline: 'biology', bigIdea: 18, bigIdeaTitle: 'How Do Rivers Shape the Land?', icon: '🐟', accentColor: 'rose', crossLinks: ['l2b18', 'l3c18'], level: 3 },
    { id: 'l3p17', title: 'When Tall Columns Bend', subtitle: 'Buckling: two failure loads, and the lower one wins', discipline: 'physics', bigIdea: 17, bigIdeaTitle: 'How Do Structures Stay Standing?', icon: '📐', accentColor: 'indigo', crossLinks: ['l2p17', 'l3b17'], level: 3 },
    { id: 'l3c17', title: 'Why Steel, of All Metals', subtitle: 'Matching expansion, and concrete that protects', discipline: 'chemistry', bigIdea: 17, bigIdeaTitle: 'How Do Structures Stay Standing?', icon: '🌡️', accentColor: 'emerald', crossLinks: ['l2c17', 'l3p17'], level: 3 },
    { id: 'l3b17', title: 'The Fourth Power', subtitle: 'What the hollow bone is really worth', discipline: 'biology', bigIdea: 17, bigIdeaTitle: 'How Do Structures Stay Standing?', icon: '🦴', accentColor: 'rose', crossLinks: ['l2b17', 'l3p17'], level: 3 },
    { id: 'l2p33', title: 'The Energy Pyramid, In Numbers', subtitle: 'Putting arithmetic on the 10% rule', discipline: 'physics', bigIdea: 33, bigIdeaTitle: 'How Do Ecosystems Support Human Life?', icon: '🔺', accentColor: 'indigo', crossLinks: ['p33'], level: 2 },
    { id: 'l2c33', title: 'The Carbon Budget', subtitle: 'Reservoirs, fluxes, and net change', discipline: 'chemistry', bigIdea: 33, bigIdeaTitle: 'How Do Ecosystems Support Human Life?', icon: '⚖️', accentColor: 'emerald', crossLinks: ['c33', 'l2p33'], level: 2 },
    { id: 'l2b33', title: 'The Maths of a Backup Plan', subtitle: 'Putting a probability on biodiversity', discipline: 'biology', bigIdea: 33, bigIdeaTitle: 'How Do Ecosystems Support Human Life?', icon: '🎲', accentColor: 'rose', crossLinks: ['b33', 'l2p33'], level: 2 },
    { id: 'l2p49', title: 'The Energy Cost of Metal', subtitle: 'Why grade beats depth', discipline: 'physics', bigIdea: 49, bigIdeaTitle: 'How Do We Use Earth Resources Responsibly?', icon: '⚙️', accentColor: 'indigo', crossLinks: ['p49'], level: 2 },
];

