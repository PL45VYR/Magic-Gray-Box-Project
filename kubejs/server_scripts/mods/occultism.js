ServerEvents.recipes(event => {

    // Spirit Fire Recipes
    event.recipes.occultism.spirit_fire('minecraft:blackstone', 'forbidden_arcanus:darkstone')
    event.recipes.occultism.spirit_fire('malum:azure_runewood_sapling', 'malum:runewood_sapling')

    // Otherrock and Otherstone Recipe Tweaks
    event.replaceInput({ id: 'occultism:spirit_fire/otherrock' }, 'minecraft:diorite', 'malum:tainted_rock')
    event.replaceInput({ id: 'occultism:spirit_fire/otherstone' }, 'minecraft:andesite', 'malum:twisted_rock')

    // Research Fragment Recipe Tweaks
    event.replaceInput({ output: 'occultism:research_fragment_dust' }, 'minecraft:experience_bottle', 'forbidden_arcanus:xpetrified_orb')

    // Fragile Soul Gem Recipe Tweaks
    event.replaceInput({ output: 'occultism:fragile_soul_gem' }, 'minecraft:iron_ingot', 'eidolon_repraised:arcane_gold_ingot')
    event.replaceInput({ output: 'occultism:fragile_soul_gem' }, 'minecraft:egg', 'forbidden_arcanus:quantum_core')

    // Eidolon Plants Recipes
    event.recipes.occultism.spirit_trade(
        WeightedRecipeResult.of('eidolon_repraised:avennian_sprig', 2, 100),
        'minecraft:fern',
        'occultism:trader_otherworld_saplings'
    )

    event.recipes.occultism.spirit_trade(
        WeightedRecipeResult.of('eidolon_repraised:merammer_root', 2, 100),
        'minecraft:oxeye_daisy',
        'occultism:trader_otherworld_saplings'
    )

    event.recipes.occultism.spirit_trade(
        WeightedRecipeResult.of('eidolon_repraised:mirecap', 2, 100),
        'minecraft:crimson_fungus',
        'occultism:trader_otherworld_saplings'
    )

    event.recipes.occultism.spirit_trade(
        WeightedRecipeResult.of('eidolon_repraised:oanna_bloom', 2, 100),
        'minecraft:lily_pad',
        'occultism:trader_otherworld_saplings'
    )

    event.recipes.occultism.spirit_trade(
        WeightedRecipeResult.of('eidolon_repraised:sildrian_seed', 2, 100),
        'minecraft:jungle_leaves',
        'occultism:trader_otherworld_saplings'
    )

    // Soul Shard Crystallizer Recipe (what are we doing..?)
    event.custom({
        "type": "occultism:crystallize",
        "ignore_crystallize_multiplier": true,
        "ingredient": {
            "item": "forbidden_arcanus:soul"
        },
        "min_tier": 3,
        "result": {
            "type": "occultism:item",
            "count": 1,
            "id": "eidolon_repraised:soul_shard"
        }
    })

    // First Frontier Recipe
    event.recipes.occultism.ritual(
        Item.of('gateways:gate_pearl[gateways:gateway="apotheosis:tiered/frontier"]'),
        [
            "reliquary:chelicerae",
            "reliquary:chelicerae",
            "occultism:iesnium_ingot",
            "reliquary:rib_bone",
            "reliquary:rib_bone",
            "reliquary:zombie_heart",
            "reliquary:zombie_heart",
            "reliquary:zombie_heart"
        ],
        'endermanoverhaul:summoner_pearl',
        'occultism:craft_djinni'
    ).dummy('kubejs:dummy_craft_frontier')
        .entityToSacrifice(EntityToSacrifice.of('friendsandfoes:glares', 'Glare'))

    // Sunlit Ascent Recipe
    event.recipes.occultism.ritual(
        Item.of('gateways:gate_pearl[gateways:gateway="apotheosis:tiered/ascent"]'),
        [
            "reliquary:eye_of_the_storm",
            "reliquary:eye_of_the_storm",
            "reliquary:eye_of_the_storm",
            "reliquary:eye_of_the_storm",
            "reliquary:bat_wing",
            "reliquary:bat_wing",
            "hazennstuff:permafrost_fragment",
            "hazennstuff:permafrost_fragment",
            "reliquary:frozen_core",
            "reliquary:frozen_core",
            "hazennstuff:elder_guardian_spine",
            "hazennstuff:elder_guardian_spine"
        ],
        'endermanoverhaul:summoner_pearl',
        'occultism:craft_afrit'
    ).dummy('kubejs:dummy_craft_ascent')
        .entityToSacrifice(EntityToSacrifice.of('c:goats', 'Goats'))

    // Gray Paste Recipe Tweak
    event.replaceInput({ output: 'occultism:gray_paste' }, 'minecraft:phantom_membrane', 'actuallyadditions:empowered_enori_crystal')

    // Blazebloom Goo Recipe
    event.recipes.occultism.ritual(
        Item.of('justdirethings:gooblock_tier2'),
        [
            "justdirethings:gooblock_tier1",
            "reliquary:molten_core",
            "malum:blazing_quartz",
            "minecraft:nether_wart",
            "reliquary:molten_core",
            "reliquary:molten_core",
            "malum:blazing_quartz",
            "minecraft:nether_wart"
        ],
        'occultism:book_of_binding_bound_afrit',
        'occultism:craft_afrit'
    ).dummy('kubejs:dummy_craft_blazebloom_goo')

    // Void Shimmer Goo Recipe
    event.recipes.occultism.ritual(
        Item.of('justdirethings:gooblock_tier3'),
        [
            "oritech:enderic_compound",
            "oritech:enderic_compound",
            "oritech:enderic_compound",
            "oritech:enderic_compound",
            "enderio:ender_crystal_powder",
            "enderio:ender_crystal_powder",
            "reliquary:nebulous_heart",
            "reliquary:nebulous_heart"
        ],
        'justdirethings:gooblock_tier2',
        'occultism:contact_wild_spirit'
    ).dummy('kubejs:dummy_misc_voidshimmer_goo')
        .entityToSacrifice(EntityToSacrifice.of("c:cows", "Cows"))

    // Cataclysm Eyes

    // Monstrous Eye
    event.recipes.occultism.ritual(
        Item.of('cataclysm:monstrous_eye'),
        [
            "minecraft:netherite_block",
            "hazennstuff:solar_core",
            "irons_spellbooks:cinder_essence",
            "reliquary:infernal_chalice",
            "minecraft:netherite_block",
            "hazennstuff:solar_core",
            "irons_spellbooks:cinder_essence",
            "irons_spellbooks:cinder_essence"
        ],
        'minecraft:ender_eye',
        'occultism:possess_unbound_afrit'
    ).dummy('kubejs:dummy_possess_monstrous_eye')
        .entityToSacrifice(EntityToSacrifice.of("c:golems/iron", "Iron Golems"))

    // Mech Eye
    event.recipes.occultism.ritual(
        Item.of('cataclysm:mech_eye'),
        [
            "oritech:heisenberg_compensator",
            "hazennstuff:dreadsteel_ingot",
            "oritech:ion_thruster",
            "hazennstuff:dreadsteel_ingot",
            "oritech:enderic_lens",
            "hazennstuff:dreadsteel_ingot",
            "oritech:ion_thruster",
            "hazennstuff:dreadsteel_ingot"
        ],
        'minecraft:ender_eye',
        'occultism:contact_wild_spirit'
    ).dummy('kubejs:dummy_misc_mech_eye')
        .entityToSacrifice(EntityToSacrifice.of("c:golems/copper", "Copper Golems"))

    // Flame Eye
    event.recipes.occultism.ritual(
        Item.of('cataclysm:flame_eye'),
        [
            "quark:soul_bead",
            "discerning_the_eldritch:soul_ember",
            "reliquary:molten_core",
            "powah:crystal_blazing",
            "quark:soul_bead",
            "discerning_the_eldritch:soul_ember",
            "reliquary:molten_core",
            "powah:crystal_blazing"
        ],
        'minecraft:ender_eye',
        'occultism:contact_wild_spirit'
    ).dummy('kubejs:dummy_misc_flame_eye')
        .entityToSacrifice(EntityToSacrifice.of("friendsandfoes:wildfires", "Wildfire"))

    // Cursed Eye
    event.recipes.occultism.ritual(
        Item.of('cataclysm:cursed_eye'),
        [
            "#c:ingots/steel",
            "#c:ingots/steel",
            "eidolon_repraised:tattered_cloth",
            "eidolon_repraised:tattered_cloth",
            "forbidden_arcanus:deorum_ingot",
            "forbidden_arcanus:deorum_ingot",
            "forbidden_arcanus:deorum_ingot",
            "forbidden_arcanus:deorum_ingot"
        ],
        'minecraft:ender_eye',
        'occultism:contact_wild_spirit'
    ).dummy('kubejs:dummy_misc_cursed_eye')
        .entityToSacrifice(EntityToSacrifice.of("c:giant_skeletons", "Giant Skeleton"))

    // Extra Miners Ores
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('xycraft_world:xychorium_ore_stone_blue',
            1,
            244
        ),
        '#occultism:miners/ores'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('xycraft_world:xychorium_ore_stone_green',
            1,
            244
        ),
        '#occultism:miners/ores'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('xycraft_world:xychorium_ore_stone_red',
            1,
            244
        ),
        '#occultism:miners/ores'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('xycraft_world:xychorium_ore_stone_dark',
            1,
            244
        ),
        '#occultism:miners/ores'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('xycraft_world:xychorium_ore_stone_light',
            1,
            244
        ),
        '#occultism:miners/ores'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('malum:soulstone_ore',
            1,
            560
        ),
        '#occultism:miners/ores'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('malum:brilliant_stone',
            1,
            322
        ),
        '#occultism:miners/ores'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('malum:blazing_quartz_ore',
            1,
            560
        ),
        '#occultism:miners/ores'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('malum:deepslate_soulstone_ore',
            1,
            560
        ),
        '#occultism:miners/deeps'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('malum:brilliant_deepslate',
            1,
            322
        ),
        '#occultism:miners/deeps'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('railcraft:firestone_ore',
            1,
            171
        ),
        '#occultism:miners/deeps'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('malum:cthonic_gold_ore',
            1,
            222
        ),
        '#occultism:miners/deeps'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('hazennstuff:dreadstone_ore',
            1,
            369
        ),
        '#occultism:miners/deeps'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('hazennstuff:solar_core_netherrack_ore',
            1,
            314
        ),
        '#occultism:miners/deeps'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('hazennstuff:chlorophyte_ore',
            1,
            130
        ),
        '#occultism:miners/deeps'
    )

    event.recipes.occultism.miner(
        WeightedRecipeResult.of('xycraft_world:xychorium_storage_blue',
            1,
            90
        ),
        '#occultism:miners/eldritch'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('xycraft_world:xychorium_storage_green',
            1,
            90
        ),
        '#occultism:miners/eldritch'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('xycraft_world:xychorium_storage_red',
            1,
            90
        ),
        '#occultism:miners/eldritch'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('xycraft_world:xychorium_storage_dark',
            1,
            90
        ),
        '#occultism:miners/eldritch'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('xycraft_world:xychorium_storage_light',
            1,
            90
        ),
        '#occultism:miners/eldritch'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('malum:block_of_raw_soulstone',
            1,
            90
        ),
        '#occultism:miners/eldritch'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('malum:block_of_brilliance',
            1,
            90
        ),
        '#occultism:miners/eldritch'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('malum:block_of_blazing_quartz',
            1,
            90
        ),
        '#occultism:miners/eldritch'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('railcraft:raw_firestone',
            9,
            10
        ),
        '#occultism:miners/eldritch'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('malum:block_of_cthonic_gold',
            1,
            10
        ),
        '#occultism:miners/eldritch'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('hazennstuff:dreadstone',
            9,
            90
        ),
        '#occultism:miners/eldritch'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('hazennstuff:solar_core',
            9,
            90
        ),
        '#occultism:miners/eldritch'
    )
    event.recipes.occultism.miner(
        WeightedRecipeResult.of('hazennstuff:chlorophyte_chunk',
            9,
            10
        ),
        '#occultism:miners/eldritch'
    )
})