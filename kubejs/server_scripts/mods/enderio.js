ServerEvents.recipes(event => {
    // Dark Steel Replacements
    event.replaceInput({ mod: "hazennstuff" }, '#c:ingots/steel', 'enderio:dark_steel_ingot')

    // Alloy Recipe Builder
    const alloying = (output, input, alloy_power) => {
        event.recipes.enderio.alloy_smelting(Item.of(output, 2), input, alloy_power)
        event.recipes.oritech.foundry(Item.of(output, 2), input)
    }
    const imbalanced_alloying = (output, input, alloy_power) => {
        event.recipes.enderio.alloy_smelting(output, input, alloy_power)
        event.recipes.oritech.foundry(output, input)
    }

    // Steel Ingot
    imbalanced_alloying(unifyItem('c:ingots/steel'), ['#c:ingots/iron', '#c:dusts/coal_coke'], 3200)
    imbalanced_alloying(unifyItem('c:ingots/steel'), ['#c:ingots/iron', '#c:dusts/coal_petcoke'], 3200)
    // Electrum Ingot
    alloying(unifyItem('c:ingots/electrum'), ['#c:ingots/gold', '#c:ingots/silver'], 3200)
    // Redstone Ingot
    imbalanced_alloying('extendedcrafting:redstone_ingot', ['#c:ingots/iron', 'actuallyadditions:restonia_crystal'], 3200)
    // Conductive Alloy
    alloying('enderio:conductive_alloy_ingot', ['#c:ingots/copper', '#c:ingots/silver'], 3200)
    // Energetic Alloy
    alloying('enderio:energetic_alloy_ingot', ['#c:ingots/blazegold', '#c:ingots/conductive_alloy'], 4800)
    // Vibrant Alloy
    imbalanced_alloying('enderio:vibrant_alloy_ingot', ['#c:ingots/energetic_alloy', 'create:experience_block'], 5600)
    // Redstone Alloy
    alloying('enderio:redstone_alloy_ingot', ['#c:ingots/energetic_alloy', '#c:ingots/redstone_ingot'], 4800)
    // Pulsating Alloy
    imbalanced_alloying('enderio:pulsating_alloy_ingot', ['powah:steel_energized', '#c:dusts/ender_pearl'], 4800)
    // Soularium
    imbalanced_alloying('enderio:soularium_ingot', ['powah:steel_energized', 'minecraft:soul_sand'], 5600)
    // End Steel
    imbalanced_alloying('enderio:end_steel_ingot', ['powah:steel_energized', 'minecraft:end_stone'], 6400)

    // Crystaltine Ingot
    event.recipes.enderio.alloy_smelting('3x extendedcrafting:crystaltine_ingot', [Ingredient.of('#c:ingots/platinum').withCount(2), 'forbidden_arcanus:arcane_crystal', 'apotheosis:luminous_crystal_shard'], 8000)

    // Pulsating Crystal Recipe Tweak
    event.replaceInput({ output: "enderio:pulsating_crystal" }, 'minecraft:diamond', 'actuallyadditions:diamatine_crystal')

    // Vibrating Crystal Recipe Tweak
    event.replaceInput({ output: "enderio:vibrant_crystal" }, 'minecraft:emerald', 'actuallyadditions:emeradic_crystal')

    // Dielectric Paste Recipe
    event.recipes.enderio.alloy_smelting(Item.of('powah:dielectric_paste', 2), [Ingredient.of('#c:dusts/coal', 2), 'minecraft:clay_ball'], 3200)

    // Photovoltaic Composite Recipe Tweaks
    event.replaceInput({ output: "enderio:photovoltaic_composite" }, Ingredient.of('#c:dusts/coal'), Ingredient.of('#c:gems/black_quartz'))
    event.replaceInput({ output: "enderio:photovoltaic_composite" }, Ingredient.of('#c:silicon'), 'powah:dielectric_paste')

    // Conduit Binder Recipe Tweaks
    event.recipes.enderio.alloy_smelting("enderio:conduit_binder", ["enderio:conduit_binder_composite"], 3000)

    // Slice n Splice Recipe Tweaks
    event.replaceInput({type: 'enderio:slicing'}, '#c:silicon', '#kubejs:splicing_material')

    // Ensouled Chassis Recipe
    event.custom({
        "type": "powah:energizing",
        "energy": 250000,
        "ingredients": [
            {
                "item": "enderio:void_chassis"
            },
            {
                "item": "powah:steel_energized"
            },
            {
                "item": "enderio:soul_chain"
            },
            {
                "tag": "c:ingots/soularium"
            }
        ],
        "result": {
            "count": 1,
            "id": "enderio:ensouled_chassis"
        }
    })
})