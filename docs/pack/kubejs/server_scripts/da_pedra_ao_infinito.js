// Da pedra ao infinito | Forge 1.20.1 | pt-BR
// Cada recurso substitui somente o ID indicado. Mantém tipos, quantidades e condições do pacote.
ServerEvents.highPriorityData(event => {

  // Prensa do Create · dois tijolos do Tinkers reforçam a carcaça.
  event.addJson("create:recipes/crafting/kinetics/mechanical_press.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "C": {
        "item": "create:andesite_casing"
      },
      "I": {
        "tag": "forge:storage_blocks/iron"
      },
      "S": {
        "item": "create:shaft"
      },
      "B": {
        "item": "tconstruct:seared_brick"
      }
    },
    "pattern": [
      " S ",
      "BCB",
      " I "
    ],
    "result": {
      "item": "create:mechanical_press"
    },
    "show_notification": true
  })

  // Coqueria · conserva os três blocos por receita.
  event.addJson("immersiveengineering:recipes/crafting/cokebrick.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "c": {
        "tag": "forge:clay"
      },
      "m": {
        "tag": "forge:sandstone"
      },
      "s": {
        "tag": "forge:ingots/brick"
      },
      "b": {
        "item": "tconstruct:seared_brick"
      }
    },
    "pattern": [
      "csc",
      "bmb",
      "csc"
    ],
    "result": {
      "count": 3,
      "item": "immersiveengineering:cokebrick"
    },
    "show_notification": true
  })

  // Misturador · dois componentes mecânicos de ferro.
  event.addJson("create:recipes/crafting/kinetics/mechanical_mixer.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "C": {
        "item": "create:andesite_casing"
      },
      "I": {
        "item": "create:whisk"
      },
      "S": {
        "item": "create:cogwheel"
      },
      "P": {
        "item": "immersiveengineering:component_iron"
      }
    },
    "pattern": [
      " S ",
      "PCP",
      " I "
    ],
    "result": {
      "item": "create:mechanical_mixer"
    },
    "show_notification": true
  })

  // Alto-forno · duas chapas da prensa do Create.
  event.addJson("immersiveengineering:recipes/crafting/blastbrick.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "c": {
        "tag": "forge:ingots/nether_brick"
      },
      "m": {
        "item": "minecraft:magma_block"
      },
      "s": {
        "tag": "forge:ingots/brick"
      },
      "p": {
        "item": "create:copper_sheet"
      }
    },
    "pattern": [
      "cpc",
      "sms",
      "cpc"
    ],
    "result": {
      "count": 3,
      "item": "immersiveengineering:blastbrick"
    },
    "show_notification": true
  })

  // Estrutura Thermal · madeira tratada, componente de ferro e liga de andesito.
  event.addJson("thermal:recipes/machine_frame.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "conditions": [
      {
        "type": "thermal:flag",
        "flag": "machine_frame"
      }
    ],
    "key": {
      "G": {
        "tag": "forge:glass"
      },
      "I": {
        "tag": "forge:ingots/iron"
      },
      "T": {
        "tag": "forge:gears/tin"
      },
      "A": {
        "item": "create:andesite_alloy"
      },
      "W": {
        "tag": "forge:treated_wood"
      },
      "C": {
        "item": "immersiveengineering:component_iron"
      }
    },
    "pattern": [
      "IAI",
      "GTG",
      "WCW"
    ],
    "result": {
      "item": "thermal:machine_frame"
    },
    "show_notification": true
  })

  // Acumulador de água · filtro de carvão do Droplets of Thirst.
  event.addJson("thermal:recipes/device_water_gen.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "conditions": [
      {
        "type": "thermal:flag",
        "flag": "device_water_gen"
      }
    ],
    "key": {
      "C": {
        "item": "minecraft:bucket"
      },
      "G": {
        "tag": "forge:glass"
      },
      "I": {
        "tag": "forge:ingots/copper"
      },
      "P": {
        "item": "thermal:redstone_servo"
      },
      "F": {
        "item": "droplets_of_thirst:charcoal_filter"
      }
    },
    "pattern": [
      "IFI",
      "GCG",
      "IPI"
    ],
    "result": {
      "item": "thermal:device_water_gen"
    },
    "show_notification": true
  })

  // Insolador fitogênico · duas essências de Inferium.
  event.addJson("thermal:recipes/machine_insolator.json", {
    "type": "minecraft:crafting_shaped",
    "category": "building",
    "key": {
      "C": {
        "item": "thermal:machine_frame"
      },
      "I": {
        "tag": "forge:gears/lumium"
      },
      "P": {
        "item": "thermal:rf_coil"
      },
      "X": {
        "item": "minecraft:dirt"
      },
      "Y": {
        "tag": "forge:glass"
      },
      "E": {
        "item": "mysticalagriculture:inferium_essence"
      }
    },
    "pattern": [
      "EXE",
      "YCY",
      "IPI"
    ],
    "result": {
      "item": "thermal:machine_insolator"
    },
    "show_notification": true
  })

  // Broca elétrica · duas ligas reforçadas do Mekanism.
  event.addJson("thermal:recipes/flux_drill.json", {
    "type": "minecraft:crafting_shaped",
    "category": "equipment",
    "key": {
      "C": {
        "tag": "forge:gears/gold"
      },
      "G": {
        "tag": "forge:gears/tin"
      },
      "I": {
        "tag": "forge:ingots/iron"
      },
      "P": {
        "item": "thermal:rf_coil"
      },
      "X": {
        "item": "thermal:drill_head"
      },
      "A": {
        "item": "mekanism:alloy_reinforced"
      }
    },
    "pattern": [
      "AXA",
      "ICI",
      "GPG"
    ],
    "result": {
      "item": "thermal:flux_drill"
    },
    "show_notification": true
  })

  // Fundição por indução · dois blocos de tijolos refratários.
  event.addJson("thermal:recipes/machine_smelter.json", {
    "type": "minecraft:crafting_shaped",
    "category": "building",
    "key": {
      "C": {
        "item": "thermal:machine_frame"
      },
      "I": {
        "tag": "forge:gears/invar"
      },
      "P": {
        "item": "thermal:rf_coil"
      },
      "X": {
        "item": "minecraft:blast_furnace"
      },
      "Y": {
        "tag": "forge:sand"
      },
      "B": {
        "item": "tconstruct:seared_bricks"
      }
    },
    "pattern": [
      "BXB",
      "YCY",
      "IPI"
    ],
    "result": {
      "item": "thermal:machine_smelter"
    },
    "show_notification": true
  })

  // Melhoria endurecida · tubo eletrônico do Create.
  event.addJson("thermal:recipes/augments/upgrade_augment_1.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "conditions": [
      {
        "type": "thermal:flag",
        "flag": "upgrade_augments"
      }
    ],
    "key": {
      "G": {
        "tag": "forge:glass"
      },
      "I": {
        "tag": "forge:ingots/invar"
      },
      "R": {
        "tag": "forge:dusts/redstone"
      },
      "X": {
        "tag": "forge:gears/gold"
      },
      "P": {
        "item": "create:electron_tube"
      }
    },
    "pattern": [
      "IPI",
      "RXR",
      "IGI"
    ],
    "result": {
      "item": "thermal:upgrade_augment_1"
    },
    "show_notification": true
  })

  // Infusor · consome o molde de ouro, bronze de ametista, mecanismo de precisão e estrutura Thermal.
  event.addJson("mekanism:recipes/metallurgic_infuser.json", {
    "type": "minecraft:crafting_shaped",
    "key": {
      "#": {
        "item": "minecraft:furnace"
      },
      "O": {
        "tag": "forge:ingots/osmium"
      },
      "R": {
        "tag": "forge:dusts/redstone"
      },
      "M": {
        "item": "thermal:machine_frame"
      },
      "T": {
        "item": "tconstruct:ingot_cast"
      },
      "P": {
        "item": "create:precision_mechanism"
      },
      "B": {
        "item": "tconstruct:amethyst_bronze_ingot"
      }
    },
    "pattern": [
      "M#T",
      "ROR",
      "P#B"
    ],
    "result": {
      "item": "mekanism:metallurgic_infuser"
    }
  })

  // Carcaça de aço · componente de aço da Immersive e Invar.
  event.addJson("mekanism:recipes/steel_casing.json", {
    "type": "minecraft:crafting_shaped",
    "key": {
      "G": {
        "tag": "forge:glass/silica"
      },
      "O": {
        "tag": "forge:ingots/osmium"
      },
      "S": {
        "tag": "forge:ingots/steel"
      },
      "P": {
        "item": "immersiveengineering:component_steel"
      },
      "I": {
        "item": "thermal:invar_ingot"
      }
    },
    "pattern": [
      "SPS",
      "GOG",
      "SIS"
    ],
    "result": {
      "item": "mekanism:steel_casing"
    }
  })

  // Melhoria reforçada · circuito avançado.
  event.addJson("thermal:recipes/augments/upgrade_augment_2.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "conditions": [
      {
        "type": "thermal:flag",
        "flag": "upgrade_augments"
      }
    ],
    "key": {
      "G": {
        "tag": "forge:gems/quartz"
      },
      "I": {
        "tag": "forge:ingots/electrum"
      },
      "R": {
        "tag": "forge:gears/signalum"
      },
      "X": {
        "item": "thermal:upgrade_augment_1"
      },
      "C": {
        "item": "mekanism:advanced_control_circuit"
      }
    },
    "pattern": [
      "ICI",
      "RXR",
      "IGI"
    ],
    "result": {
      "item": "thermal:upgrade_augment_2"
    },
    "show_notification": true
  })

  // Fundição primitiva · bobina RF.
  event.addJson("enderio:recipes/primitive_alloy_smelter.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "D": {
        "item": "minecraft:deepslate"
      },
      "F": {
        "item": "minecraft:furnace"
      },
      "G": {
        "tag": "forge:dusts/grains_of_infinity"
      },
      "R": {
        "item": "thermal:rf_coil"
      }
    },
    "pattern": [
      "FFF",
      "DGD",
      "DRD"
    ],
    "result": {
      "item": "enderio:primitive_alloy_smelter"
    },
    "show_notification": true
  })

  // Chassi vazio · circuito básico.
  event.addJson("enderio:recipes/void_chassis.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "B": {
        "item": "minecraft:iron_bars"
      },
      "G": {
        "tag": "forge:dusts/grains_of_infinity"
      },
      "I": {
        "tag": "forge:ingots/iron"
      },
      "C": {
        "item": "mekanism:basic_control_circuit"
      }
    },
    "pattern": [
      "BCB",
      "IGI",
      "BIB"
    ],
    "result": {
      "item": "enderio:void_chassis"
    },
    "show_notification": true
  })

  // Fundição de ligas · melhoria endurecida do Thermal.
  event.addJson("enderio:recipes/alloy_smelter.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "C": {
        "item": "minecraft:cauldron"
      },
      "F": {
        "item": "minecraft:furnace"
      },
      "G": {
        "tag": "forge:gears/iron"
      },
      "I": {
        "tag": "forge:ingots/dark_steel"
      },
      "V": {
        "item": "enderio:void_chassis"
      },
      "U": {
        "item": "thermal:upgrade_augment_1"
      }
    },
    "pattern": [
      "IUI",
      "FVF",
      "GCG"
    ],
    "result": {
      "item": "enderio:alloy_smelter"
    },
    "show_notification": true
  })

  // Estrutura rudimentar · circuito básico e bobina RF.
  event.addJson("industrialforegoing:recipes/machine_frame_pity.json", {
    "type": "forge:conditional",
    "recipes": [
      {
        "conditions": [
          {
            "type": "forge:and",
            "values": [
              {
                "type": "forge:item_exists",
                "item": "industrialforegoing:machine_frame_pity"
              }
            ]
          }
        ],
        "recipe": {
          "type": "minecraft:crafting_shaped",
          "category": "misc",
          "key": {
            "I": {
              "tag": "forge:ingots/iron"
            },
            "R": {
              "tag": "forge:storage_blocks/redstone"
            },
            "W": {
              "tag": "minecraft:logs"
            },
            "C": {
              "item": "mekanism:basic_control_circuit"
            },
            "F": {
              "item": "thermal:rf_coil"
            }
          },
          "pattern": [
            "WCW",
            "IRI",
            "WFW"
          ],
          "result": {
            "item": "industrialforegoing:machine_frame_pity"
          },
          "show_notification": true
        }
      }
    ]
  })

  // Dissolução · capacitor de duas camadas do Ender IO.
  event.addJson("industrialforegoing:recipes/dissolution_chamber.json", {
    "type": "forge:conditional",
    "recipes": [
      {
        "conditions": [
          {
            "type": "forge:and",
            "values": [
              {
                "type": "forge:item_exists",
                "item": "industrialforegoing:dissolution_chamber"
              }
            ]
          }
        ],
        "recipe": {
          "type": "minecraft:crafting_shaped",
          "category": "misc",
          "key": {
            "B": {
              "item": "minecraft:bucket"
            },
            "C": {
              "tag": "forge:chests"
            },
            "D": {
              "tag": "forge:gears/diamond"
            },
            "G": {
              "tag": "forge:ingots/gold"
            },
            "M": {
              "tag": "industrialforegoing:machine_frame/pity"
            },
            "P": {
              "tag": "forge:plastic"
            },
            "E": {
              "item": "enderio:double_layer_capacitor"
            }
          },
          "pattern": [
            "PCP",
            "BMB",
            "GDE"
          ],
          "result": {
            "item": "industrialforegoing:dissolution_chamber"
          },
          "show_notification": true
        }
      }
    ]
  })

  // Estufa de cultivo · circuito básico.
  event.addJson("immersiveengineering:recipes/crafting/cloche.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "c": {
        "item": "immersiveengineering:component_iron"
      },
      "e": {
        "item": "immersiveengineering:light_bulb"
      },
      "g": {
        "tag": "forge:glass"
      },
      "w": {
        "tag": "forge:treated_wood"
      },
      "b": {
        "item": "mekanism:basic_control_circuit"
      }
    },
    "pattern": [
      "geg",
      "gbg",
      "wcw"
    ],
    "result": {
      "item": "immersiveengineering:cloche"
    },
    "show_notification": true
  })

  // Altar de infusão · circuito básico e servo de redstone.
  event.addJson("mysticalagriculture:recipes/infusion_altar.json", {
    "type": "minecraft:crafting_shaped",
    "pattern": [
      "GCG",
      "BSR",
      "SSS"
    ],
    "key": {
      "S": {
        "item": "minecraft:stone"
      },
      "C": {
        "item": "minecraft:red_wool"
      },
      "G": {
        "tag": "forge:ingots/gold"
      },
      "B": {
        "item": "mekanism:basic_control_circuit"
      },
      "R": {
        "item": "thermal:redstone_servo"
      }
    },
    "result": {
      "item": "mysticalagriculture:infusion_altar"
    }
  })

  // Inscriber · dois pistões pegajosos, capacitor básico e circuito avançado.
  event.addJson("ae2:recipes/network/blocks/inscribers.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "a": {
        "tag": "forge:ingots/iron"
      },
      "b": {
        "item": "minecraft:sticky_piston"
      },
      "c": {
        "tag": "forge:ingots/copper"
      },
      "E": {
        "item": "enderio:basic_capacitor"
      },
      "C": {
        "item": "mekanism:advanced_control_circuit"
      }
    },
    "pattern": [
      "Cba",
      "cEa",
      "aba"
    ],
    "result": {
      "item": "ae2:inscriber"
    },
    "show_notification": true
  })

  // Drive ME · plástico do Industrial Foregoing.
  event.addJson("ae2:recipes/network/blocks/storage_drive.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "a": {
        "tag": "forge:ingots/iron"
      },
      "b": {
        "item": "ae2:engineering_processor"
      },
      "c": {
        "item": "ae2:fluix_glass_cable"
      },
      "P": {
        "item": "industrialforegoing:plastic"
      }
    },
    "pattern": [
      "aba",
      "cPc",
      "aba"
    ],
    "result": {
      "item": "ae2:drive"
    },
    "show_notification": true
  })

  // Controlador ME · estrutura simples e capacitor de duas camadas.
  event.addJson("ae2:recipes/network/blocks/controller.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "a": {
        "item": "ae2:smooth_sky_stone_block"
      },
      "b": {
        "item": "ae2:fluix_crystal"
      },
      "c": {
        "item": "ae2:engineering_processor"
      },
      "M": {
        "item": "industrialforegoing:machine_frame_simple"
      },
      "D": {
        "item": "enderio:double_layer_capacitor"
      }
    },
    "pattern": [
      "aMa",
      "bcb",
      "aDa"
    ],
    "result": {
      "item": "ae2:controller"
    },
    "show_notification": true
  })

  // Unidade de fabricação · duas placas de plástico.
  event.addJson("ae2:recipes/network/crafting/cpu_crafting_unit.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "a": {
        "tag": "forge:ingots/iron"
      },
      "b": {
        "item": "ae2:calculation_processor"
      },
      "c": {
        "item": "ae2:fluix_glass_cable"
      },
      "d": {
        "item": "ae2:logic_processor"
      },
      "P": {
        "item": "industrialforegoing:plastic"
      }
    },
    "pattern": [
      "Pba",
      "cdc",
      "abP"
    ],
    "result": {
      "item": "ae2:crafting_unit"
    },
    "show_notification": true
  })

  // Montador molecular · mecanismo de precisão.
  event.addJson("ae2:recipes/network/crafting/molecular_assembler.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "a": {
        "tag": "forge:ingots/iron"
      },
      "b": {
        "item": "ae2:quartz_glass"
      },
      "c": {
        "item": "ae2:annihilation_core"
      },
      "d": {
        "item": "minecraft:crafting_table"
      },
      "e": {
        "item": "ae2:formation_core"
      },
      "P": {
        "item": "create:precision_mechanism"
      }
    },
    "pattern": [
      "aPa",
      "cde",
      "aba"
    ],
    "result": {
      "item": "ae2:molecular_assembler"
    },
    "show_notification": true
  })

  // Altar do despertar · processador de engenharia e estrutura simples.
  event.addJson("mysticalagriculture:recipes/awakening_altar.json", {
    "type": "minecraft:crafting_shaped",
    "pattern": [
      "GCG",
      "ESM",
      "SSS"
    ],
    "key": {
      "S": {
        "item": "mysticalagriculture:soulstone"
      },
      "C": {
        "item": "minecraft:orange_wool"
      },
      "G": {
        "tag": "forge:ingots/gold"
      },
      "E": {
        "item": "ae2:engineering_processor"
      },
      "M": {
        "item": "industrialforegoing:machine_frame_simple"
      }
    },
    "result": {
      "item": "mysticalagriculture:awakening_altar"
    }
  })

  // Núcleo de teletransporte · um processador de engenharia.
  event.addJson("mekanism:recipes/teleportation_core.json", {
    "type": "minecraft:crafting_shaped",
    "key": {
      "#": {
        "tag": "forge:gems/lapis"
      },
      "A": {
        "tag": "mekanism:alloys/atomic"
      },
      "D": {
        "tag": "forge:gems/diamond"
      },
      "I": {
        "tag": "forge:ingots/gold"
      },
      "E": {
        "item": "ae2:engineering_processor"
      }
    },
    "pattern": [
      "#A#",
      "EDI",
      "#A#"
    ],
    "result": {
      "item": "mekanism:teleportation_core"
    }
  })

  // Minerador digital · estrutura avançada. Mantém o tipo mek_data.
  event.addJson("mekanism:recipes/digital_miner.json", {
    "type": "mekanism:mek_data",
    "key": {
      "A": {
        "tag": "mekanism:alloys/atomic"
      },
      "R": {
        "item": "mekanism:robit"
      },
      "S": {
        "item": "mekanism:logistical_sorter"
      },
      "T": {
        "item": "mekanism:teleportation_core"
      },
      "X": {
        "item": "mekanism:steel_casing"
      },
      "F": {
        "item": "industrialforegoing:machine_frame_advanced"
      }
    },
    "pattern": [
      "AFA",
      "SRS",
      "TXT"
    ],
    "result": {
      "item": "mekanism:digital_miner"
    }
  })

  // Melhoria ressonante · capacitor octádico.
  event.addJson("thermal:recipes/augments/upgrade_augment_3.json", {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "conditions": [
      {
        "type": "thermal:flag",
        "flag": "upgrade_augments"
      }
    ],
    "key": {
      "G": {
        "tag": "thermal:glass/hardened"
      },
      "I": {
        "tag": "forge:ingots/enderium"
      },
      "R": {
        "tag": "forge:gears/lumium"
      },
      "X": {
        "item": "thermal:upgrade_augment_2"
      },
      "O": {
        "item": "enderio:octadic_capacitor"
      }
    },
    "pattern": [
      "IOI",
      "RXR",
      "IGI"
    ],
    "result": {
      "item": "thermal:upgrade_augment_3"
    },
    "show_notification": true
  })

  // Portas de fissão · dois processadores de cálculo para cada par de portas.
  event.addJson("mekanismgenerators:recipes/fission_reactor/port.json", {
    "type": "minecraft:crafting_shaped",
    "key": {
      "C": {
        "tag": "forge:circuits/elite"
      },
      "F": {
        "item": "mekanismgenerators:fission_reactor_casing"
      },
      "P": {
        "item": "ae2:calculation_processor"
      }
    },
    "pattern": [
      "PFP",
      "FCF",
      " F "
    ],
    "result": {
      "count": 2,
      "item": "mekanismgenerators:fission_reactor_port"
    }
  })

  // Núcleo de dracônio · liga atômica e processador lógico.
  event.addJson("draconicevolution:recipes/components/draconium_core.json", {
    "type": "minecraft:crafting_shaped",
    "key": {
      "A": {
        "tag": "forge:ingots/draconium"
      },
      "B": {
        "tag": "forge:ingots/gold"
      },
      "C": {
        "tag": "forge:gems/diamond"
      },
      "M": {
        "item": "mekanism:alloy_atomic"
      },
      "E": {
        "item": "ae2:logic_processor"
      }
    },
    "pattern": [
      "ABA",
      "MCE",
      "ABA"
    ],
    "result": {
      "item": "draconicevolution:draconium_core"
    }
  })

  // Fusão dracônica · estrutura avançada, duas essências de ferro, duas de Supremium e controlador ME.
  event.addJson("draconicevolution:recipes/machines/crafting_core.json", {
    "type": "minecraft:crafting_shaped",
    "key": {
      "A": {
        "tag": "forge:storage_blocks/lapis"
      },
      "C": {
        "item": "draconicevolution:draconium_core"
      },
      "H": {
        "item": "mysticalagriculture:iron_essence"
      },
      "M": {
        "item": "industrialforegoing:machine_frame_advanced"
      },
      "S": {
        "item": "mysticalagriculture:supremium_essence"
      },
      "E": {
        "item": "ae2:controller"
      }
    },
    "pattern": [
      "AMA",
      "SCS",
      "HEH"
    ],
    "result": {
      "item": "draconicevolution:crafting_core"
    }
  })

  // Controle da fusão do Mekanism · núcleo desperto.
  event.addJson("mekanismgenerators:recipes/reactor/controller.json", {
    "type": "minecraft:crafting_shaped",
    "key": {
      "C": {
        "tag": "forge:circuits/ultimate"
      },
      "F": {
        "item": "mekanismgenerators:fusion_reactor_frame"
      },
      "T": {
        "item": "mekanism:basic_chemical_tank"
      },
      "D": {
        "item": "draconicevolution:awakened_core"
      }
    },
    "pattern": [
      "CDC",
      "FTF",
      "FFF"
    ],
    "result": {
      "item": "mekanismgenerators:fusion_reactor_controller"
    }
  })

  // Bobina do SPS · núcleo desperto.
  event.addJson("mekanism:recipes/supercharged_coil.json", {
    "type": "minecraft:crafting_shaped",
    "key": {
      "#": {
        "item": "mekanism:laser"
      },
      "A": {
        "item": "mekanism:pellet_polonium"
      },
      "C": {
        "tag": "forge:circuits/ultimate"
      },
      "c": {
        "tag": "forge:ingots/copper"
      },
      "D": {
        "item": "draconicevolution:awakened_core"
      }
    },
    "pattern": [
      "cDc",
      "C#C",
      "AAA"
    ],
    "result": {
      "item": "mekanism:supercharged_coil"
    }
  })

  // Bancada extrema · núcleo desperto, Insanium, capacitor octádico e polônio.
  event.addJson("avaritia:recipes/extreme_crafting_table.json", {
    "type": "crafting_shaped",
    "pattern": [
      "CAC",
      "BXD",
      "CPC"
    ],
    "key": {
      "C": {
        "item": "avaritia:crystal_matrix_ingot"
      },
      "X": {
        "item": "avaritia:double_compressed_crafting_table"
      },
      "A": {
        "item": "draconicevolution:awakened_core"
      },
      "B": {
        "item": "mysticalagradditions:insanium_essence"
      },
      "D": {
        "item": "enderio:octadic_capacitor"
      },
      "P": {
        "item": "mekanism:pellet_polonium"
      }
    },
    "result": {
      "item": "avaritia:extreme_crafting_table"
    }
  })

  // Final da campanha · célula criativa do AE2 na bancada extrema. Requer os nove marcos industriais.
  event.addJson("avaritia:recipes/ae2_creative_energy_cell.json", {
    "conditions": [
      {
        "type": "forge:mod_loaded",
        "modid": "ae2"
      }
    ],
    "type": "avaritia:extreme_shaped",
    "pattern": [
      "CCCCXCCCC",
      "CYYYXYYYC",
      "CYAYXYBYC",
      "CYYYDYYYC",
      "XXXEFGXXX",
      "CYYYHYYYC",
      "CYIYXYJYC",
      "CYYYXYYYC",
      "CCCCXCCCC"
    ],
    "key": {
      "C": {
        "item": "avaritia:infinity_ingot"
      },
      "Y": {
        "item": "ae2:dense_energy_cell"
      },
      "X": {
        "item": "ae2:engineering_processor"
      },
      "A": {
        "item": "thermal:upgrade_augment_3"
      },
      "B": {
        "item": "industrialforegoing:machine_frame_supreme"
      },
      "D": {
        "item": "mekanismgenerators:fusion_reactor_controller"
      },
      "E": {
        "item": "ae2:cell_component_256k"
      },
      "F": {
        "item": "draconicevolution:chaotic_core"
      },
      "G": {
        "item": "mekanism:pellet_antimatter"
      },
      "H": {
        "item": "ae2:molecular_assembler"
      },
      "I": {
        "item": "mysticalagradditions:insanium_ingot"
      },
      "J": {
        "item": "enderio:octadic_capacitor"
      }
    },
    "result": {
      "item": "ae2:creative_energy_cell"
    }
  })

  // Compatibilidade Avaritia 1.20.1 · campo item no resultado da receita extrema.
  event.addJson("avaritia:recipes/mek_creative_energy_cube.json", {
    "conditions": [
      {
        "type": "forge:mod_loaded",
        "modid": "mekanism"
      }
    ],
    "type": "avaritia:extreme_shaped",
    "key": {
      "A": {
        "item": "mekanism:ultimate_energy_cube"
      },
      "B": {
        "item": "mekanism:induction_casing"
      },
      "C": {
        "item": "mekanism:induction_port"
      },
      "D": {
        "item": "mekanism:ultimate_induction_cell"
      },
      "E": {
        "item": "mekanism:ultimate_induction_provider"
      },
      "I": {
        "item": "avaritia:infinity_ingot"
      },
      "S": {
        "item": "avaritia:infinity_catalyst"
      }
    },
    "pattern": [
      "BBBCECBBB",
      "BDDDADDDB",
      "BDSDADSDB",
      "CDDDIDDDC",
      "EAAISIAAE",
      "CDDDIDDDC",
      "BDSDADSDB",
      "BDDDADDDB",
      "BBBCECBBB"
    ],
    "result": {
      "count": 1,
      "item": "mekanism:creative_energy_cube"
    },
    "tier": 4
  })

  // Compatibilidade Avaritia 1.20.1 · campo item no resultado da receita extrema.
  event.addJson("avaritia:recipes/mek_creative_bin.json", {
    "conditions": [
      {
        "type": "forge:mod_loaded",
        "modid": "mekanism"
      },
      {
        "type": "forge:mod_loaded",
        "modid": "mekanismgenerators"
      }
    ],
    "type": "avaritia:extreme_shaped",
    "key": {
      "A": {
        "item": "mekanismgenerators:fusion_reactor_frame"
      },
      "B": {
        "item": "mekanism:ultimate_energy_cube"
      },
      "C": {
        "item": "mekanism:ultimate_fluid_tank"
      },
      "D": {
        "item": "mekanism:ultimate_chemical_tank"
      },
      "E": {
        "item": "mekanism:ultimate_bin"
      },
      "I": {
        "item": "avaritia:infinity_ingot"
      },
      "S": {
        "item": "avaritia:infinity_catalyst"
      }
    },
    "pattern": [
      "AAAAAAAAA",
      "AEIIIIIEA",
      "AEIIIIIEA",
      "AEIIIIIEA",
      "AEEESEEEA",
      "AEEEEEEEA",
      "AEBCDCBEA",
      "AEBCDCBEA",
      "AAAAAAAAA"
    ],
    "result": {
      "count": 1,
      "item": "mekanism:creative_bin"
    },
    "tier": 4
  })

  // Compatibilidade Avaritia 1.20.1 · campo item no resultado da receita extrema.
  event.addJson("avaritia:recipes/mek_creative_chemical_tank.json", {
    "conditions": [
      {
        "type": "forge:mod_loaded",
        "modid": "mekanism"
      }
    ],
    "type": "avaritia:extreme_shaped",
    "key": {
      "A": {
        "item": "mekanism:ultimate_chemical_tank"
      },
      "B": {
        "item": "mekanism:dynamic_tank"
      },
      "C": {
        "item": "mekanism:structural_glass"
      },
      "D": {
        "item": "mekanism:dynamic_valve"
      },
      "I": {
        "item": "avaritia:infinity_ingot"
      },
      "S": {
        "item": "avaritia:infinity_catalyst"
      }
    },
    "pattern": [
      "   B B   ",
      " SAADAAS ",
      " ABBBBBA ",
      " ABBCBBA ",
      " ABCICBA ",
      " ABBCBBA ",
      " ABBBBBA ",
      " SAADAAS ",
      "         "
    ],
    "result": {
      "count": 1,
      "item": "mekanism:creative_chemical_tank"
    },
    "tier": 4
  })

  // Compatibilidade Avaritia 1.20.1 · campo item no resultado da receita extrema.
  event.addJson("avaritia:recipes/mek_creative_fluid_tank.json", {
    "conditions": [
      {
        "type": "forge:mod_loaded",
        "modid": "mekanism"
      }
    ],
    "type": "avaritia:extreme_shaped",
    "key": {
      "A": {
        "item": "mekanism:ultimate_fluid_tank"
      },
      "B": {
        "item": "mekanism:dynamic_tank"
      },
      "C": {
        "item": "mekanism:structural_glass"
      },
      "D": {
        "item": "mekanism:dynamic_valve"
      },
      "I": {
        "item": "avaritia:infinity_ingot"
      },
      "S": {
        "item": "avaritia:infinity_catalyst"
      }
    },
    "pattern": [
      "         ",
      " SAADAAS ",
      " ABBCBBA ",
      " ABBCBBA ",
      " ACCICCA ",
      " ABBCBBA ",
      " ABBCBBA ",
      " SAADAAS ",
      "         "
    ],
    "result": {
      "count": 1,
      "item": "mekanism:creative_fluid_tank"
    },
    "tier": 4
  })

  // Compatibilidade com Avaritia Universal · nome do bloco do Infinito no grande ritual.
  event.addJson("mysticalagricultureplus:recipes/grand_infusion/avaritia_execution_sword.json", {
    "conditions": [
      {
        "type": "forge:mod_loaded",
        "modid": "avaritia"
      },
      {
        "type": "forge:mod_loaded",
        "modid": "mysticalagradditions"
      },
      {
        "type": "mysticalagriculture:crop_enabled",
        "crop": "mysticalagricultureplus:plus_infinity"
      }
    ],
    "type": "mysticalagricultureplus:grand_infusion",
    "input": {
      "type": "mysticalagricultureplus:augment",
      "item": "mysticalagricultureplus:infinity_sword",
      "one_hit_kill": true
    },
    "pattern": [
      "KEEEBEEEK",
      "EICICICIE",
      "ECFFFFFCE",
      "EIFASAFIE",
      "BCFA@AFCB",
      "EIFAAAFIE",
      "ECFFFFFCE",
      "EICICICIE",
      "KEEEBEEEK"
    ],
    "key": {
      "S": {
        "item": "avaritia:infinity_sword"
      },
      "A": {
        "item": "avaritia:infinity_ingot"
      },
      "F": {
        "item": "mysticalagricultureplus:awakened_insanium_block"
      },
      "C": {
        "item": "avaritia:infinity_catalyst"
      },
      "I": {
        "item": "avaritia:infinity_ingot"
      },
      "K": {
        "item": "avaritia:infinity_block"
      },
      "B": {
        "item": "mysticalagricultureplus:infinity_essence_block"
      },
      "E": {
        "item": "mysticalagricultureplus:infinity_essence"
      }
    },
    "energy": 2500000000,
    "transfer_components": true,
    "result": {
      "id": "mysticalagricultureplus:infinity_sword",
      "count": 1,
      "nbt": "{\"mysticalagricultureplus:one_hit_kill\":1b,\"mysticalagricultureplus:avaritia_execution\":1b,\"mysticalagricultureplus:plus_durability\":10}"
    }
  })

  // Angel Ring 2 · cada passo usa o anel anterior e aumenta o tempo de voo por carga.
  // Diamond Ring · a armação consome uma élitra e duas barras de Manyullyn do Tinkers.
  event.addJson("angelring:recipes/diamond_ring.json", {
    "type": "minecraft:crafting_shaped",
    "category": "equipment",
    "pattern": [
      "TDT",
      "MEM",
      "TDT"
    ],
    "key": {
      "T": { "item": "minecraft:ghast_tear" },
      "D": { "item": "minecraft:diamond_block" },
      "M": { "item": "tconstruct:manyullyn_ingot" },
      "E": { "item": "minecraft:elytra" }
    },
    "result": {
      "item": "angelring:diamond_ring",
      "count": 1
    }
  })

  // Angel Ring · duas estrelas do Nether, mecanismo de precisão e liga reforçada.
  event.addJson("angelring:recipes/angel_ring.json", {
    "type": "minecraft:crafting_shaped",
    "category": "equipment",
    "pattern": [
      "FPF",
      "GRG",
      "SAS"
    ],
    "key": {
      "F": { "item": "minecraft:feather" },
      "P": { "item": "create:precision_mechanism" },
      "G": { "item": "minecraft:gold_block" },
      "R": { "item": "angelring:diamond_ring" },
      "S": { "item": "minecraft:nether_star" },
      "A": { "item": "mekanism:alloy_reinforced" }
    },
    "result": {
      "item": "angelring:angel_ring",
      "count": 1
    }
  })

  // Leadstone · a bobina do Thermal e dois Energy Tablets convertem o voo para FE.
  event.addJson("angelring:recipes/leadstone_angel_ring.json", {
    "type": "minecraft:crafting_shaped",
    "category": "equipment",
    "conditions": [
      {
        "type": "forge:mod_loaded",
        "modid": "thermal"
      }
    ],
    "pattern": [
      "LBL",
      "TRT",
      "LUL"
    ],
    "key": {
      "L": { "item": "thermal:lead_ingot" },
      "B": { "item": "thermal:rf_coil" },
      "T": { "item": "mekanism:energy_tablet" },
      "R": { "item": "angelring:angel_ring" },
      "U": { "item": "thermal:upgrade_augment_1" }
    },
    "result": {
      "item": "angelring:leadstone_angel_ring",
      "count": 1
    }
  })

  // Energetic · capacitores de duas camadas, circuito avançado e processador de engenharia.
  event.addJson("angelring:recipes/energetic_angel_ring.json", {
    "type": "minecraft:crafting_shaped",
    "category": "equipment",
    "conditions": [
      {
        "type": "forge:mod_loaded",
        "modid": "thermal"
      }
    ],
    "pattern": [
      "ECE",
      "DRD",
      "EPE"
    ],
    "key": {
      "E": { "item": "enderio:energetic_alloy_ingot" },
      "C": { "item": "mekanism:advanced_control_circuit" },
      "D": { "item": "enderio:double_layer_capacitor" },
      "R": { "item": "angelring:leadstone_angel_ring" },
      "P": { "item": "ae2:engineering_processor" }
    },
    "result": {
      "item": "angelring:energetic_angel_ring",
      "count": 1
    }
  })

  // Hardened · Invar, duas placas de HDPE, circuito de elite e melhoria reforçada.
  event.addJson("angelring:recipes/hardened_angel_ring.json", {
    "type": "minecraft:crafting_shaped",
    "category": "equipment",
    "conditions": [
      {
        "type": "forge:mod_loaded",
        "modid": "thermal"
      }
    ],
    "pattern": [
      "ICI",
      "HRH",
      "IUI"
    ],
    "key": {
      "I": { "item": "thermal:invar_ingot" },
      "C": { "item": "mekanism:elite_control_circuit" },
      "H": { "item": "mekanism:hdpe_sheet" },
      "R": { "item": "angelring:energetic_angel_ring" },
      "U": { "item": "thermal:upgrade_augment_2" }
    },
    "result": {
      "item": "angelring:hardened_angel_ring",
      "count": 1
    }
  })

  // Reinforced · engrenagens de Signalum, liga vibrante, capacitor octádico e núcleo de teletransporte.
  event.addJson("angelring:recipes/reinforced_angel_ring.json", {
    "type": "minecraft:crafting_shaped",
    "category": "equipment",
    "conditions": [
      {
        "type": "forge:mod_loaded",
        "modid": "thermal"
      }
    ],
    "pattern": [
      "VCV",
      "GRG",
      "VNV"
    ],
    "key": {
      "V": { "item": "enderio:vibrant_alloy_ingot" },
      "C": { "item": "enderio:octadic_capacitor" },
      "G": { "item": "thermal:signalum_gear" },
      "R": { "item": "angelring:hardened_angel_ring" },
      "N": { "item": "mekanism:teleportation_core" }
    },
    "result": {
      "item": "angelring:reinforced_angel_ring",
      "count": 1
    }
  })

  // Resonant · Enderium, duas essências de Supremium, núcleo Wyvern e melhoria ressonante.
  event.addJson("angelring:recipes/resonant_angel_ring.json", {
    "type": "minecraft:crafting_shaped",
    "category": "equipment",
    "conditions": [
      {
        "type": "forge:mod_loaded",
        "modid": "thermal"
      }
    ],
    "pattern": [
      "EWE",
      "SRS",
      "EUE"
    ],
    "key": {
      "E": { "item": "thermal:enderium_ingot" },
      "W": { "item": "draconicevolution:wyvern_core" },
      "S": { "item": "mysticalagriculture:supremium_essence" },
      "R": { "item": "angelring:reinforced_angel_ring" },
      "U": { "item": "thermal:upgrade_augment_3" }
    },
    "result": {
      "item": "angelring:resonant_angel_ring",
      "count": 1
    }
  })
  console.info("[Da pedra ao infinito] 48 receitas enviadas ao pacote de dados.")
})
